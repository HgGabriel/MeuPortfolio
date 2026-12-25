import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

/**
 * Registro das 8 páginas exclusivas. A chave é o slug em data.tsx
 * (featuredProjects) — ao renomear um projeto, atualize os dois lugares
 * e o nome do arquivo da página.
 */
export const flagshipPages: Record<string, LazyExoticComponent<ComponentType>> = {
  appfatec: lazy(() => import('./AppFatec')),
  orcamentos: lazy(() => import('./Orcamentos')),
  'discord-ai-bot': lazy(() => import('./DiscordBot')),
  xgboost: lazy(() => import('./XGBoost')),
  ancine: lazy(() => import('./Ancine')),
  pokerun: lazy(() => import('./Pokerun')),
  'credit-api': lazy(() => import('./CreditApi')),
  'produtos-naturais': lazy(() => import('./ProdutosNaturais')),
}
