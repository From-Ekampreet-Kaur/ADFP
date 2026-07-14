import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { adminApi } from '../services/adminApi'
import { courseApi } from '../services/courseApi'
import { feeApi } from '../services/feeApi'

const AdminContext = createContext(null)

export const AdminProvider = ({ children }) => {
  const [dashboard, setDashboard] = useState(null)
  const [students, setStudents] = useState([])
  const [admissions, setAdmissions] = useState([])
  const [courses, setCourses] = useState([])
  const [fees, setFees] = useState([])
  const [reports, setReports] = useState(null)
  const [documents, setDocuments] = useState([])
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
      setError(requestError.message || 'Unable to load admin information.')
      throw requestError
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadDashboard = useCallback(() => runRequest(adminApi.getDashboard, setDashboard), [runRequest])
  const loadStudents = useCallback((params) => runRequest(() => adminApi.getStudents(params), setStudents), [runRequest])
  const updateStudent = useCallback((id, payload) => runRequest(() => adminApi.updateStudent(id, payload), setStudents), [runRequest])
  const loadAdmissions = useCallback((params) => runRequest(() => adminApi.getAdmissions(params), setAdmissions), [runRequest])
  const updateAdmission = useCallback((id, payload) => runRequest(() => adminApi.updateAdmission(id, payload), setAdmissions), [runRequest])
  const loadCourses = useCallback(() => runRequest(courseApi.getCourses, setCourses), [runRequest])
  const saveCourse = useCallback((course) => {
    const request = course.id ? () => courseApi.updateCourse(course.id, course) : () => courseApi.createCourse(course)
    return runRequest(request, setCourses)
  }, [runRequest])
  const loadFees = useCallback((params) => runRequest(() => feeApi.getAdminFees(params), setFees), [runRequest])
  const updateFeeRecord = useCallback((id, payload) => runRequest(() => feeApi.updateFeeRecord(id, payload), setFees), [runRequest])
  const loadReports = useCallback(() => runRequest(adminApi.getReports, setReports), [runRequest])
  const loadDocuments = useCallback(() => runRequest(adminApi.getDocuments, setDocuments), [runRequest])
  const verifyDocument = useCallback((id, payload) => runRequest(() => adminApi.verifyDocument(id, payload), setDocuments), [runRequest])
  const sendNotification = useCallback((payload) => runRequest(() => adminApi.sendNotification(payload), () => undefined), [runRequest])

  const value = useMemo(() => ({
    dashboard,
    students,
    admissions,
    courses,
    fees,
    reports,
    documents,
    isLoading,
    error,
    loadDashboard,
    loadStudents,
    updateStudent,
    loadAdmissions,
    updateAdmission,
    loadCourses,
    saveCourse,
    loadFees,
    updateFeeRecord,
    loadReports,
    loadDocuments,
    verifyDocument,
    sendNotification,
    clearAdminError: () => setError(''),
  }), [
    admissions,
    courses,
    dashboard,
    documents,
    error,
    fees,
    isLoading,
    loadAdmissions,
    loadCourses,
    loadDashboard,
    loadDocuments,
    loadFees,
    loadReports,
    loadStudents,
    reports,
    saveCourse,
    sendNotification,
    students,
    updateAdmission,
    updateFeeRecord,
    updateStudent,
    verifyDocument,
  ])

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export const useAdmin = () => {
  const context = useContext(AdminContext)

  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }

  return context
}
