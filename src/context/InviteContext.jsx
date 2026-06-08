import { createContext, useContext, useState } from 'react'

const InviteContext = createContext(null)

export function InviteProvider({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <InviteContext.Provider value={{ open, openInvite: () => setOpen(true), closeInvite: () => setOpen(false) }}>
      {children}
    </InviteContext.Provider>
  )
}

export function useInvite() {
  return useContext(InviteContext)
}
