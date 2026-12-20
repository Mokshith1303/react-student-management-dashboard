function About() {
  return (
    <section className="page page--narrow">
      <div className="about-card">
        <span className="eyebrow">ABOUT THE APPLICATION</span>
        <h1>Student Management Dashboard</h1>
        <p>
          Student Hub is a clean, responsive React application created to demonstrate
          practical frontend development concepts, including reusable components,
          routing, form validation, dynamic pages, and browser-based state storage.
        </p>
        <div className="feature-grid">
          <div><strong>Organized</strong><span>Clear student records</span></div>
          <div><strong>Responsive</strong><span>Works on every device</span></div>
          <div><strong>Persistent</strong><span>Saved in local storage</span></div>
        </div>
      </div>
    </section>
  )
}

export default About
