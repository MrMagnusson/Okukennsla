import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { fieldAria } from '../aria'
import { Error } from '../Error'
import { RequiredMark } from '../RequiredMark'
import { Width } from '../Width'

/** Símanúmer og nafn þekkjast á heiti reitsins: rétt lyklaborð í síma og sjálfvirk útfylling. */
const inputHints = (name: string) => {
  if (/^(s[ií]m|phone|tel)/i.test(name)) return { type: 'tel', autoComplete: 'tel' }
  if (/^(nafn|name)$/i.test(name)) return { type: 'text', autoComplete: 'name' }
  return { type: 'text' }
}

export const Text: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required text-destructive">
            <RequiredMark />
          </span>
        )}
      </Label>
      <Input
        defaultValue={defaultValue}
        id={name}
        {...inputHints(name)}
        {...fieldAria(name, errors, required)}
        {...register(name, { required })}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}
