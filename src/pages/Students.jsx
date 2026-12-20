import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/common/StatusBadge'
import Button from '../components/common/Button'

function Students({ students }) {
  const [search, setSearch] = useState('')
  const filteredStudents = useMemo(
    () => students.filter((student) =>
      student.name.toLowerCase().includes(search.trim().toLowerCase())
    ),
    [students, search]
  )

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">DIRECTORY</span>
          <h1>Students</h1>
        </div>
        <Button to="/students/add">+ Add Student</Button>
      </div>

      <div className="panel">
        <div className="toolbar">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search students by name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="result-count">{filteredStudents.length} student(s)</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Student Name</th><th>Email</th><th>Course</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-name">
                      <span className="avatar">{student.name.charAt(0)}</span>
                      <span>{student.name}</span>
                    </div>
                  </td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td><StatusBadge status={student.status} /></td>
                  <td><Link className="view-link" to={`/students/${student.id}`}>View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="empty-state">
              <h3>No students found</h3>
              <p>Try a different name or add a new student.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Students
