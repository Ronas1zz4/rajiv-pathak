import { createContext, useContext } from 'react'

/** True once the intro sequence has finished and scroll animations may start. */
export const SiteReadyContext = createContext(false)

export const useSiteReady = () => useContext(SiteReadyContext)
