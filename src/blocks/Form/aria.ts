import type { FieldErrorsImpl } from 'react-hook-form'

export const errorId = (name: string) => `${name}-villa`

/** Tengir reit við villuna sína svo skjálesarar lesi hana upp með reitnum. */
export const fieldAria = (
  name: string,
  errors: Partial<FieldErrorsImpl>,
  required?: boolean | null,
) => ({
  'aria-required': required ? true : undefined,
  'aria-invalid': errors[name] ? true : undefined,
  'aria-describedby': errors[name] ? errorId(name) : undefined,
})
