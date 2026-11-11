import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import EmergencyDialog from './EmergencyDialog'

const EmergencyContext = createContext<{ open: () => void }>({ open: () => {} })

/** Dipakai tombol "Darurat" di halaman mana pun: `const { open } = useEmergency()`. */
export const useEmergency = () => useContext(EmergencyContext)

export function EmergencyProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const navigate = useNavigate()
  const open = useCallback(() => setOpen(true), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <EmergencyContext.Provider value={value}>
      {children}
      <EmergencyDialog
        open={isOpen}
        onClose={() => setOpen(false)}
        onOpenGuide={() => {
          setOpen(false)
          navigate('/panduan')
        }}
      />
    </EmergencyContext.Provider>
  )
}
