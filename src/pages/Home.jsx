import Button from '../components/common/Button'

function Home() {
  return (
    <section className="home-hero">
      <div className="home-hero__content">
        <span className="eyebrow">STUDENT MANAGEMENT SYSTEM</span>
        <h1>Welcome to Student Hub</h1>
        <p>
          Manage student records, track academic activity, and keep course
          information organized in one simple dashboard.
        </p>
        <div className="button-group">
          <Button to="/dashboard">Open Dashboard</Button>
          <Button to="/students" variant="secondary">View Students</Button>
        </div>
      </div>
      <div className="home-hero__visual" aria-label="Student management illustration">
        <div className="visual-card visual-card--main">
          <span className="visual-label">Student overview</span>
          <div className="visual-chart">
            <span style={{ height: '44%' }}></span>
            <span style={{ height: '68%' }}></span>
            <span style={{ height: '55%' }}></span>
            <span style={{ height: '82%' }}></span>
            <span style={{ height: '72%' }}></span>
          </div>
        </div>
        <div className="visual-card visual-card--small">
          <strong>98%</strong>
          <span>Attendance</span>
        </div>
      </div>
    </section>
  )
}

export default Home
