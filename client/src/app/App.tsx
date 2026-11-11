// Hanya merangkai provider dan router. Isi halaman ada di src/features/*.
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { EventsProvider } from '@/features/kejadian/EventsProvider'
import { EmergencyProvider } from '@/components/layout/EmergencyProvider'
import AppRoutes from './routes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EventsProvider>
          <EmergencyProvider>
            <AppRoutes />
          </EmergencyProvider>
        </EventsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
