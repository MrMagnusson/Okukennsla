'use client'

import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size,
    src: srcFromProps,
    loading: loadingFromProps,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''
  let objectPosition: string | undefined

  if (!src && resource && typeof resource === 'object') {
    width = resource.width ?? undefined
    height = resource.height ?? undefined
    alt = altFromProps ?? resource.alt ?? ''
    src = getMediaUrl(resource.url, resource.updatedAt)
    if (typeof resource.focalX === 'number' && typeof resource.focalY === 'number') {
      objectPosition = `${resource.focalX}% ${resource.focalY}%`
    }
  }

  if (!src) return null

  return (
    <picture className={cn(pictureClassName)}>
      <NextImage
        alt={alt || ''}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        priority={priority}
        loading={loadingFromProps || (!priority ? 'lazy' : undefined)}
        sizes={size || '100vw'}
        src={src}
        style={objectPosition ? { objectPosition } : undefined}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}
