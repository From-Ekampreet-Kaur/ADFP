import { EmptyState } from './EmptyState'

export const Table = ({ columns, rows, emptyTitle = 'No records found', emptyMessage = 'Records will appear here once the backend provides data.' }) => {
  if (!rows?.length) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />
  }

  return (
    <div className="table-responsive cf-table-wrap">
      <table className="table align-middle cf-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column.key} scope="col">{column.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id || row.applicationId || row.email}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
