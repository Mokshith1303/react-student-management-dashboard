import { Link } from 'react-router-dom'
import StatusBadge from '../components/common/StatusBadge'
import Button from '../components/common/Button'

function Dashboard({ students }) {
  const activeStudents = students.filter((student) => student.status === 'Active').length
  const courses = new Set(students.map((student) => student.course)).size
  const recentStudents = [...students].slice(0, 5)
  const courseCounts = students.reduce((counts, student) => {
    counts[student.course] = (counts[student.course] || 0) + 1
    return counts
  }, {})
  const courseData = Object.entries(courseCounts).sort((a, b) => b[1] - a[1])
  const highestCourseCount = Math.max(...courseData.map(([, count]) => count), 1)

  const cards = [
    { label: 'Total Students', value: students.length, icon: 'Users', tone: 'blue' },
    { label: 'Active Students', value: activeStudents, icon: 'Check', tone: 'green' },
    { label: 'Total Courses', value: courses, icon: 'Book', tone: 'purple' },
  ]

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h1>Dashboard</h1>
        </div>
        <Button to="/students/add">+ Add Student</Button>
      </div>

      <div className="summary-grid">
        {cards.map((card) => (
          <article className="summary-card" key={card.label}>
            <div className={`summary-card__icon summary-card__icon--${card.tone}`}>
              {card.icon === 'Users' && 'ST'}
              {card.icon === 'Check' && 'AC'}
              {card.icon === 'Book' && 'CS'}
            </div>
            <div>
              <p>{card.label}</p>
              <strong>{card.value}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="panel course-panel">
          <div className="panel__heading">
            <h2>Students by Course</h2>
            <span className="panel-note">{courses} courses</span>
          </div>
          <div className="course-chart">
            {courseData.map(([course, count]) => (
              <div className="course-bar" key={course}>
                <div className="course-bar__label">
                  <span>{course}</span>
                  <strong>{count}</strong>
                </div>
                <div className="course-bar__track">
                  <span style={{ width: `${(count / highestCourseCount) * 100}%` }}></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel activity-panel">
          <div className="panel__heading">
            <h2>Quick Summary</h2>
          </div>
          <div className="activity-list">
            <div><span className="activity-dot activity-dot--green"></span><p><strong>{activeStudents}</strong> active students</p></div>
            <div><span className="activity-dot activity-dot--teal"></span><p><strong>{students.length - activeStudents}</strong> inactive students</p></div>
            <div><span className="activity-dot activity-dot--gold"></span><p><strong>{courses}</strong> available courses</p></div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel__heading">
          <h2>Recently Added Students</h2>
          <Link to="/students">View all</Link>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Student</th><th>Course</th><th>Status</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {recentStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    <Link className="student-name" to={`/students/${student.id}`}>
                      <span className="avatar">{student.name.charAt(0)}</span>
                      <span>{student.name}<small>{student.email}</small></span>
                    </Link>
                  </td>
                  <td>{student.course}</td>
                  <td><StatusBadge status={student.status} /></td>
                  <td>{student.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
