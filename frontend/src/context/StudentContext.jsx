import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { feeApi } from '../services/feeApi'
import { studentApi } from '../services/studentApi'

const StudentContext = createContext(null)

export const StudentProvider = ({ children }) => {
  const [dashboard, setDashboard] = useState(null)
  const [profile, setProfile] = useState(null)
  const [admission, setAdmission] = useState(null)
  const [applicationStatus, setApplicationStatus] = useState(null)
  const [fees, setFees] = useState(null)
  const [payments, setPayments] = useState([])
  const [supportTickets, setSupportTickets] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const runRequest = useCallback(async (request, onSuccess) => {
    setIsLoading(true)
    setError('')

    try {
      const result = await request()
      const payload = result.data || result
      onSuccess(payload)
      return payload
    } catch (requestError) {
      const message = requestError?.message || requestError?.data?.message || 'Unable to load student information.'
      setError(message)
      throw requestError
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadDashboard = useCallback(() => runRequest(studentApi.getDashboard, setDashboard), [runRequest])
  const loadProfile = useCallback(() => runRequest(studentApi.getProfile, setProfile), [runRequest])
  const updateProfile = useCallback((payload) => runRequest(() => studentApi.updateProfile(payload), setProfile), [runRequest])
  const loadAdmission = useCallback(() => runRequest(studentApi.getAdmission, setAdmission), [runRequest])
  const saveAdmission = useCallback((payload) => runRequest(() => studentApi.saveAdmission(payload), setAdmission), [runRequest])
  const loadApplicationStatus = useCallback(() => runRequest(studentApi.getApplicationStatus, setApplicationStatus), [runRequest])
  const loadFees = useCallback(() => runRequest(feeApi.getStudentFees, setFees), [runRequest])
  const loadPayments = useCallback(() => runRequest(feeApi.getPaymentHistory, setPayments), [runRequest])
  const createPayment = useCallback((payload) => runRequest(() => feeApi.createPayment(payload), setPayments), [runRequest])
  const loadSupportTickets = useCallback(() => runRequest(studentApi.getSupportTickets, setSupportTickets), [runRequest])
  const createSupportTicket = useCallback((payload) => runRequest(() => studentApi.createSupportTicket(payload), setSupportTickets), [runRequest])

  const value = useMemo(() => ({
    dashboard,
    profile,
    admission,
    applicationStatus,
    fees,
    payments,
    supportTickets,
    isLoading,
    error,
    loadDashboard,
    loadProfile,
    updateProfile,
    loadAdmission,
    saveAdmission,
    loadApplicationStatus,
    loadFees,
    loadPayments,
    createPayment,
    loadSupportTickets,
    createSupportTicket,
    clearStudentError: () => setError(''),
  }), [
    admission,
    applicationStatus,
    createPayment,
    createSupportTicket,
    dashboard,
    error,
    fees,
    isLoading,
    loadAdmission,
    loadApplicationStatus,
    loadDashboard,
    loadFees,
    loadPayments,
    loadProfile,
    loadSupportTickets,
    payments,
    profile,
    saveAdmission,
    supportTickets,
    updateProfile,
  ])

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

export const useStudent = () => {
  const context = useContext(StudentContext)

  if (!context) {
    throw new Error('useStudent must be used within StudentProvider')
  }

  return context
}
