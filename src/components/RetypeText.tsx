import { useEffect, useRef, useState } from 'react'

interface RetypeTextProps {
  text: string
  /** ms por caractere */
  speed?: number
}

/**
 * Mostra o texto e, quando ele muda (troca de idioma), redigita o novo texto
 * letra por letra com um cursor. Na primeira renderização aparece inteiro.
 * O texto completo fica invisível por baixo para reservar o espaço, então o
 * layout não pula, e leitores de tela leem sempre a frase inteira.
 */
export default function RetypeText({ text, speed = 22 }: RetypeTextProps) {
  const [shown, setShown] = useState(text)
  const [typing, setTyping] = useState(false)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text)
      return
    }
    let i = 0
    setShown('')
    setTyping(true)
    const id = window.setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(id)
        setTyping(false)
      }
    }, speed)
    return () => window.clearInterval(id)
  }, [text, speed])

  return (
    <span className="relative block">
      <span className="invisible block" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0 block" aria-hidden="true">
        {shown}
        {typing && <span className="retype-caret" />}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
