'use client'
import React, { createContext, useContext } from 'react'

import { defaultLocale, type Locale } from './config'
import { getDictionary } from './dictionary'

const LocaleContext = createContext<Locale>(defaultLocale)

export const LocaleProvider = ({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) => <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>

export const useLocale = () => useContext(LocaleContext)
export const useT = () => getDictionary(useLocale())
