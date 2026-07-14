import { useEffect } from 'react'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { ErrorState } from '../../components/ui/ErrorState'
import { Loader } from '../../components/ui/Loader'
import { useAdmin } from '../../context/AdminContext'

export const CoursesPage = () => {
  const { courses, loadCourses, isLoading, error } = useAdmin()

  useEffect(() => {
    loadCourses().catch(() => undefined)
  }, [loadCourses])

  return (
    <section className="cf-page-section">
      <div className="container">
        <div className="cf-page-title">
          <span className="cf-kicker">Programs</span>
          <h1>Explore available courses.</h1>
          <p>Course records are loaded from the backend so admissions and admin course management stay aligned.</p>
        </div>
        {isLoading && <Loader label="Loading courses" />}
        {error && <ErrorState message={error} />}
        {!isLoading && !error && !courses?.length && <EmptyState title="No courses published" message="Published courses from the backend will appear here." />}
        <div className="row g-4">
          {courses?.map((course) => (
            <div className="col-md-6 col-xl-4" key={course.id}>
              <Card title={course.name} subtitle={course.department} icon="bi-journal-bookmark">
                <p>{course.description}</p>
                <span className="cf-chip">{course.duration}</span>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
