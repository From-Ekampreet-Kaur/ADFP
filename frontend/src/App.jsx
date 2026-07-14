import { ToastViewport } from './components/ui/ToastViewport'
import { useNotifications } from './context/NotificationContext'
import { AppRoutes } from './routes/AppRoutes'

export const App = () => {
  const { toasts, removeToast } = useNotifications()

  return (
    <>
      <AppRoutes />
      <ToastViewport toasts={toasts} onClose={removeToast} />
    </>
  )
}
