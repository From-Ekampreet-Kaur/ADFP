import { useEffect } from 'react'
import { Button } from '../../components/ui/Button'
import { Table } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'documentType', label: 'Document' },
  { key: 'uploadedAt', label: 'Uploaded' },
  { key: 'status', label: 'Status' },
  {
    key: 'actions',
    label: 'Actions',
    render: (row) => <Button variant="secondary" icon="bi-shield-check" onClick={() => row.onVerify?.(row.id)}>Verify</Button>,
  },
]

export const DocumentVerificationPage = () => {
  const { documents, loadDocuments, verifyDocument } = useAdmin()

  useEffect(() => {
    loadDocuments().catch(() => undefined)
  }, [loadDocuments])

  const rows = documents.map((document) => ({
    ...document,
    onVerify: (id) => verifyDocument(id, { status: 'verified' }).catch(() => undefined),
  }))

  return (
    <div className="cf-stack">
      <div className="cf-dashboard-title">
        <span className="cf-kicker">Documents</span>
        <h1>Document verification</h1>
        <p>Review uploaded student documents and update verification decisions.</p>
      </div>
      <Table columns={columns} rows={rows} emptyTitle="No documents awaiting verification" />
    </div>
  )
}
