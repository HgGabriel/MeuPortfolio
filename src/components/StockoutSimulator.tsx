import { useEffect, useMemo, useState } from 'react'

/**
 * Simulador de risco de ruptura. Roda no navegador o modelo do zero (as mesmas
 * fórmulas do notebook), exportado em JSON depois do retreino: árvores planas,
 * ponto de partida (log-odds da taxa real), taxa de aprendizado e limiar.
 * "O que mais pesou" soma, em cada árvore, quanto cada variável mudou a
 * previsão no caminho até a folha.
 */

interface FlatTree {
  f: number[]
  t: number[]
  l: number[]
  r: number[]
  v: number[]
}

export interface StockoutModel {
  features: string[]
  base: number
  lr: number
  threshold: number
  /** Para cada variável com controle: os valores por onde o controle passa. */
  steps: Record<string, number[]>
  examples: Record<'risk' | 'edge' | 'safe', Record<string, number>>
  trees: FlatTree[]
}

export interface SimulatorLabels {
  loading: string
  failed: string
  examples: Record<'risk' | 'edge' | 'safe', string>
  pickExample: string
  features: Record<string, string>
  risk: string
  high: string
  low: string
  thresholdNote: string
  weights: string
  raises: string
  lowers: string
  note: string
}

const SLIDERS = ['national_inv', 'in_transit_qty', 'forecast_3_month', 'sales_1_month', 'lead_time', 'perf_6_month_avg']
/**
 * Previsões e vendas aparecem no dataset em várias janelas (3, 6, 9 meses...).
 * O controle mexe na primeira e as outras acompanham no mesmo ritmo mensal.
 */
const LINKED: Record<string, [string, number][]> = {
  forecast_3_month: [
    ['forecast_6_month', 2],
    ['forecast_9_month', 3],
  ],
  sales_1_month: [
    ['sales_3_month', 3],
    ['sales_6_month', 6],
    ['sales_9_month', 9],
  ],
}
/** Grupos de variáveis que somam juntas em "o que mais pesou". */
const GROUP: Record<string, string> = {
  forecast_6_month: 'forecast_3_month',
  forecast_9_month: 'forecast_3_month',
  sales_3_month: 'sales_1_month',
  sales_6_month: 'sales_1_month',
  sales_9_month: 'sales_1_month',
  perf_12_month_avg: 'perf_6_month_avg',
}
const sigmoid = (z: number) => 1 / (1 + Math.exp(-z))

function explain(model: StockoutModel, row: number[]) {
  let z = model.base
  const contrib = new Array(model.features.length).fill(0)
  for (const t of model.trees) {
    let n = 0
    z += model.lr * t.v[0]
    while (t.l[n] !== -1) {
      const next = row[t.f[n]] <= t.t[n] ? t.l[n] : t.r[n]
      contrib[t.f[n]] += model.lr * (t.v[next] - t.v[n])
      z += model.lr * (t.v[next] - t.v[n])
      n = next
    }
  }
  return { p: sigmoid(z), contrib }
}

// posição do controle (0 a 49) mais próxima de um valor
function nearestIndex(qs: number[], v: number) {
  let best = 0
  for (let i = 1; i < qs.length; i++) if (Math.abs(qs[i] - v) < Math.abs(qs[best] - v)) best = i
  return best
}

const fmt = (v: number, feature: string) =>
  feature === 'perf_6_month_avg' ? `${Math.round(v * 100)}%` : Math.round(v).toLocaleString()

export default function StockoutSimulator({ src, labels }: { src: string; labels: SimulatorLabels }) {
  const [model, setModel] = useState<StockoutModel | null>(null)
  const [failed, setFailed] = useState(false)
  const [example, setExample] = useState<'risk' | 'edge' | 'safe'>('edge')
  const [values, setValues] = useState<Record<string, number>>({})

  useEffect(() => {
    let alive = true
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((m: StockoutModel) => {
        if (!alive) return
        setModel(m)
        setValues(m.examples.edge)
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [src])

  const result = useMemo(() => {
    if (!model) return null
    const row = model.features.map((f) => values[f] ?? 0)
    return explain(model, row)
  }, [model, values])

  if (failed) return <p className="text-[0.875rem] text-muted">{labels.failed}</p>
  if (!model || !result) return <p className="text-[0.875rem] text-muted">{labels.loading}</p>

  const high = result.p >= model.threshold
  // a barra de risco usa a escala do limiar: o limiar fica sempre no meio
  const gauge = result.p < model.threshold ? (result.p / model.threshold) * 50 : 50 + ((result.p - model.threshold) / (1 - model.threshold)) * 50
  const grouped = new Map<string, number>()
  model.features.forEach((f, i) => {
    const g = GROUP[f] ?? f
    grouped.set(g, (grouped.get(g) ?? 0) + result.contrib[i])
  })
  const top = [...grouped.entries()]
    .map(([f, c]) => ({ f, c }))
    .sort((a, b) => Math.abs(b.c) - Math.abs(a.c))
    .slice(0, 5)
  const maxC = Math.max(...top.map((x) => Math.abs(x.c)), 1e-6)

  const pick = (k: 'risk' | 'edge' | 'safe') => {
    setExample(k)
    setValues(model.examples[k])
  }

  return (
    <div className="grid grid-cols-1 gap-6 rounded-[1.25rem] border border-line bg-card p-5 sm:p-7 lg:grid-cols-[1fr_1fr] lg:gap-10">
      {/* Entradas */}
      <div className="flex flex-col gap-5">
        <div>
          <div className="mb-2 text-[0.8125rem] text-muted">{labels.pickExample}</div>
          <div className="flex flex-wrap gap-2">
            {(['risk', 'edge', 'safe'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => pick(k)}
                aria-pressed={example === k}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-[0.8125rem] ${
                  example === k ? 'border-(--accent-project) text-fg' : 'border-line text-muted'
                }`}
              >
                {labels.examples[k]}
              </button>
            ))}
          </div>
        </div>
        {SLIDERS.filter((f) => model.steps[f]).map((f) => {
          const qs = model.steps[f]
          const v = values[f] ?? qs[0]
          return (
            <label key={f} className="flex flex-col gap-1 text-[0.8125rem] text-muted">
              <span className="flex justify-between gap-3">
                <span>{labels.features[f] ?? f}</span>
                <strong className="text-fg">{fmt(v, f)}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={qs.length - 1}
                value={nearestIndex(qs, v)}
                onChange={(e) => {
                  const x = qs[Number(e.target.value)]
                  setValues((old) => {
                    const next = { ...old, [f]: x }
                    for (const [g, k] of LINKED[f] ?? []) next[g] = x * k
                    return next
                  })
                }}
                className="w-full accent-(--accent-project)"
              />
            </label>
          )
        })}
      </div>

      {/* Resultado */}
      <div className="flex flex-col gap-6">
        <div aria-live="polite">
          <div className="mb-1 text-[0.8125rem] text-muted">{labels.risk}</div>
          <div className="flex items-baseline gap-3">
            <span className="font-poppins text-[2.75rem] leading-none font-extrabold tracking-[-0.0938rem] text-fg">
              {(result.p * 100).toFixed(1)}%
            </span>
            <span className={`text-[0.9375rem] font-semibold ${high ? 'text-(--accent-project)' : 'text-muted'}`}>
              {high ? labels.high : labels.low}
            </span>
          </div>
          <div className="relative mt-4 h-2.5 rounded-full bg-soft">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-(--accent-project) transition-[width] duration-300"
              style={{ width: `${Math.max(2, Math.min(100, gauge))}%` }}
            />
            <div className="absolute -inset-y-1 left-1/2 w-0.5 bg-fg" />
          </div>
          <div className="mt-2 text-[0.75rem] text-muted">
            {labels.thresholdNote.replace('{t}', `${(model.threshold * 100).toFixed(1)}%`)}
          </div>
        </div>

        <div>
          <div className="mb-3 text-[0.8125rem] text-muted">{labels.weights}</div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {top.map(({ f, c }) => (
              <li key={f} className="grid grid-cols-[130px_1fr] items-center gap-3 text-[0.8125rem] sm:grid-cols-[160px_1fr]">
                <span className="truncate text-fg">{labels.features[f] ?? f}</span>
                <span className="relative h-2 rounded-full bg-soft" title={c > 0 ? labels.raises : labels.lowers}>
                  <span
                    className={`absolute inset-y-0 rounded-full ${c > 0 ? 'left-1/2 bg-(--accent-project)' : 'right-1/2 bg-muted'}`}
                    style={{ width: `${(Math.abs(c) / maxC) * 50}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between text-[0.7188rem] text-muted">
            <span>← {labels.lowers}</span>
            <span>{labels.raises} →</span>
          </div>
        </div>
        <p className="m-0 text-[0.7812rem] leading-[1.6] text-muted">{labels.note}</p>
      </div>
    </div>
  )
}
