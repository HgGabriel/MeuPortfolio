import { useCallback } from 'react'
import { localizeProject, type ProjectBase } from '../data'
import { useLang } from '../i18n'

/** Devolve uma função que troca os textos do projeto para o idioma atual. */
export function useLocalizedProject() {
  const lang = useLang()
  return useCallback(<T extends ProjectBase>(p: T): T => localizeProject(p, lang), [lang])
}
