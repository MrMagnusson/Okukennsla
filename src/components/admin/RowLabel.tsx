'use client'
import { useRowLabel } from '@payloadcms/ui'

type Row = Record<string, unknown> & { link?: { label?: string } }

const make = (pick: (data: Row) => unknown, fallback: string) => {
  const Label = () => {
    const { data, rowNumber } = useRowLabel<Row>()
    const value = pick(data || {})
    const n = (rowNumber ?? 0) + 1
    return <span>{typeof value === 'string' && value.trim() ? value : `${fallback} ${n}`}</span>
  }
  return Label
}

export const LinkRowLabel = make((d) => d.link?.label, 'Tengill')
export const TitleRowLabel = make((d) => d.title, 'Atriði')
export const NameRowLabel = make((d) => d.name, 'Liður')
export const QuestionRowLabel = make((d) => d.question, 'Spurning')
