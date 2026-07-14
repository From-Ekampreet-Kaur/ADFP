import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { NotificationCard } from '../../components/ui/NotificationCard'
import { useNotifications } from '../../context/NotificationContext'

export const StudentNotificationsPage = () => {
  const { notifications, loadNotifications, markAsRead, isLoading, error, clearNotificationError } = useNotifications()

  useEffect(() => {
    loadNotifications().catch(() => undefined)
  }, [loadNotifications])

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Notifications</span>
        <h1>Student notifications</h1>
        <p>Admission decisions, payment reminders, and support updates are collected here.</p>
      </div>
      {isLoading && <Loader label="Loading notifications" />}
      {error && <ErrorState message={error} title="We could not load your notifications" />}
      {!isLoading && !error && !notifications?.length && <EmptyState title="No notifications" message="Notifications from the backend will appear here." />}
      {!isLoading && !error && notifications?.map((notification) => (
        <NotificationCard key={notification.id} notification={notification} onMarkRead={markAsRead} />
      ))}
      <Button variant="secondary" icon="bi-arrow-clockwise" onClick={() => { clearNotificationError(); loadNotifications().catch(() => undefined) }}>Retry</Button>
    </div>
  )
}
