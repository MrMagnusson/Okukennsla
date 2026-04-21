'use client'

import { useActionState } from 'react'
import { submitContact, type ContactFormState } from '@/actions/contact'

const initialState: ContactFormState = {}

export default function ContactForm({ formHeadline }: { formHeadline: string }) {
  const [state, action, isPending] = useActionState(submitContact, initialState)

  if (state.success) {
    return (
      <div className="bg-surface-container-lowest rounded-3xl p-8 md:p-12 shadow-sm">
        <div className="text-center py-12">
          <span className="material-symbols-outlined text-6xl text-primary mb-6 block">
            check_circle
          </span>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-4">
            Skilaboðin send!
          </h2>
          <p className="text-on-surface-variant">
            Þakka þér fyrir að hafa samband. Ég mun svara þér eins fljótt og auðið er.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface-container-lowest rounded-3xl p-8 md:p-12 shadow-sm">
      <h2 className="text-2xl font-headline font-bold text-on-surface mb-8">
        {formHeadline}
      </h2>

      <form action={action} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-on-surface-variant px-1 block">
              Netfang
            </label>
            <input
              name="email"
              type="email"
              placeholder="þitt@netfang.is"
              className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/30 transition-all outline-none font-body text-on-surface placeholder:text-on-surface-variant/50"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-on-surface-variant px-1 block">
              Viðfangsefni
            </label>
            <input
              name="subject"
              type="text"
              placeholder="Fyrirspurn um tíma"
              className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/30 transition-all outline-none font-body text-on-surface placeholder:text-on-surface-variant/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-on-surface-variant px-1 block">
            Skilaboð
          </label>
          <textarea
            name="message"
            rows={6}
            placeholder="Hvernig get ég aðstoðað þig?"
            className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/30 transition-all outline-none resize-none font-body text-on-surface placeholder:text-on-surface-variant/50"
            required
          />
        </div>

        {state.error && (
          <p className="text-error text-sm font-medium px-1">{state.error}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="bg-gradient-to-br from-primary to-primary-container text-on-primary w-full md:w-auto px-10 py-4 rounded-full font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isPending ? 'Sendi...' : 'Senda skilaboð'}
          {!isPending && (
            <span className="material-symbols-outlined">send</span>
          )}
        </button>
      </form>
    </div>
  )
}
