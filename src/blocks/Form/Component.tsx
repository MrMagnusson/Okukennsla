'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'

import { fields } from './fields'
import { HONEYPOT_FIELD } from './honeypot'
import { getClientSideURL } from '@/utilities/getURL'

export const ContactForm: React.FC<{ form: FormType }> = ({ form }) => {
  const { id: formID, confirmationMessage, confirmationType, redirect, submitButtonLabel } = form

  const formMethods = useForm({ defaultValues: form.fields as unknown as Record<string, unknown> })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const router = useRouter()

  const onSubmit = useCallback(
    async (data: Record<string, unknown>) => {
      setError(undefined)
      // Vélmenni fylla út falda reitinn. Þá látum við eins og allt hafi gengið en sendum ekkert.
      if (data[HONEYPOT_FIELD]) {
        setHasSubmitted(true)
        return
      }
      setIsLoading(true)
      try {
        const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {
          body: JSON.stringify({
            form: formID,
            submissionData: Object.entries(data)
              .filter(([, value]) => value !== undefined && value !== null && value !== '')
              .map(([field, value]) => ({ field, value: String(value) })),
          }),
          headers: { 'Content-Type': 'application/json' },
          method: 'POST',
        })
        setIsLoading(false)
        if (req.status >= 400) {
          setError('Ekki tókst að senda skilaboðin. Reyndu aftur eða hringdu.')
          return
        }
        setHasSubmitted(true)
        if (confirmationType === 'redirect' && redirect?.url) router.push(redirect.url)
      } catch {
        setIsLoading(false)
        setError('Ekki tókst að senda skilaboðin. Athugaðu nettenginguna og reyndu aftur.')
      }
    },
    [router, formID, redirect, confirmationType],
  )

  if (hasSubmitted && confirmationType === 'message') {
    return (
      <div role="status" className="border-l-4 border-pine bg-sage p-6 rounded-md">
        {confirmationMessage ? (
          <RichText data={confirmationMessage} enableGutter={false} />
        ) : (
          <p className="text-lg font-semibold">Takk! Skilaboðin eru komin til mín.</p>
        )}
      </div>
    )
  }

  return (
    <FormProvider {...formMethods}>
      <form id={String(formID)} className="relative" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="flex flex-wrap gap-x-[4%] gap-y-6">
          {(form.fields || []).map((field, index) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const Field: React.FC<any> | undefined = fields[field.blockType as keyof typeof fields]
            if (!Field) return null
            const width = 'width' in field && field.width ? Number(field.width) : 100
            return (
              <div
                key={index}
                className="w-full"
                style={{
                  flexBasis: width < 100 ? `${width - 2}%` : '100%',
                  flexGrow: width < 100 ? 1 : 0,
                }}
              >
                <Field
                  form={form}
                  {...(field as FormFieldBlock)}
                  width={undefined}
                  control={control}
                  errors={errors}
                  register={register}
                />
              </div>
            )
          })}
        </div>
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Vefsíða (ekki fylla út)
            <input autoComplete="off" tabIndex={-1} type="text" {...register(HONEYPOT_FIELD)} />
          </label>
        </div>
        {error && (
          <p role="alert" className="mt-6 text-destructive font-medium">
            {error}
          </p>
        )}
        <Button className="mt-8" disabled={isLoading} size="lg" type="submit" variant="ink">
          {isLoading ? 'Sendi…' : submitButtonLabel || 'Senda'}
        </Button>
      </form>
    </FormProvider>
  )
}
