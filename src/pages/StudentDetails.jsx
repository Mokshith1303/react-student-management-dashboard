import { useParams, Link } from 'react-router-dom'
import StatusBadge from '../components/common/StatusBadge'
import Button from '../components/common/Button'

function StudentDetails({ students }) {
  const { id } = useParams()
  const student = students.find((item) => item.id === id)

  if (!student) {
    return (
      <section className="page page--narrow">
        <div className="empty-state empty-state--card">
          <h1>Student not found</h1>
          <p>The requested student record does not exist.</p>
          <Button to="/students">Back to Students</Button>
        </div>
      </section>
    )
  }

  return (
    <section className="page page--narrow">
      <Link className="back-link" to="/students">&larr; Back to Students</Link>
      <div className="profile-card">
        <div className="profile-card__header">
          <span className="profile-avatar">{student.name.charAt(0)}</span>
          <div>
            <h1>{student.name}</h1>
            <StatusBadge status={student.status} />
          </div>
        </div>
        <div className="profile-grid">
          <div><span>Email Address</span><strong>{student.email}</strong></div>
          <div><span>Phone Number</span><strong>{student.phone}</strong></div>
          <div><span>Course</span><strong>{student.course}</strong></div>
          <div><span>Joined Date</span><strong>{student.joinedAt}</strong></div>
          <div><span>Student ID</span><strong>#{student.id}</strong></div>
          <div><span>Status</span><strong>{student.status}</strong></div>
        </div>
      </div>
    </section>
  )
}

export default StudentDetails
