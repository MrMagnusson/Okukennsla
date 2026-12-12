import React from 'react'

import type { Page } from '@/payload-types'

import {
  AboutBlock,
  CtaBlock,
  FaqBlock,
  MediaBlock,
  OptionsBlock,
  PriceListBlock,
  StepsBlock,
  TextBlock,
} from './Components'
import { FormBlock } from './Form/Block'

const components = {
  about: AboutBlock,
  cta: CtaBlock,
  faq: FaqBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  options: OptionsBlock,
  priceList: PriceListBlock,
  steps: StepsBlock,
  text: TextBlock,
}

export const RenderBlocks: React.FC<{ blocks: Page['layout'] }> = ({ blocks }) => {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, index) => {
        const Block = components[block.blockType] as React.FC<typeof block> | undefined
        if (!Block) return null
        return <Block key={block.id || index} {...block} />
      })}
    </>
  )
}
