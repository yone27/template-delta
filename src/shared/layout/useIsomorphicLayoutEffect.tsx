import { useEffect, useLayoutEffect } from 'react'
import { inClient } from '../../functions/dom/isSSR'


export const useIsomorphicLayoutEffect = inClient ? useLayoutEffect : useEffect
