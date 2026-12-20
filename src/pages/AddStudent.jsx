import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'

const courses = [
  'Computer Science',
  'Business Administration',
  'Mechanical Engineering',
  'Data Science',
  'Design',
]

function AddStudent({ onAddStudent }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Student name is required.'
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone number is required.'
    } else if (!/^[+()\d\s-]{7,}$/.test(form.phone)) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (!form.course) nextErrors.course = 'Please select a course.'
    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submitForm = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      onAddStudent(form)
      setSubmitted(true)
      window.setTimeout(() => navigate('/students'), 700)
    }
  }

  return (
    <section className="page page--narrow">
      <div className="page-heading">
        <div>
          <span className="eyebrow">STUDENT DIRECTORY</span>
          <h1>Add New Student</h1>
        </div>
      </div>

      <form className="form-card" onSubmit={submitForm} noValidate>
        {submitted && <div className="success-message">Student added successfully!</div>}
        <div className="form-grid">
          <label className="form-field">
            <span>Student Name <b>*</b></span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" />
            {errors.name && <small className="field-error">{errors.name}</small>}
          </label>
          <label className="form-field">
            <span>Email Address <b>*</b></span>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" />
            {errors.email && <small className="field-error">{errors.email}</small>}
          </label>
          <label className="form-field">
            <span>Phone Number <b>*</b></span>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
            {errors.phone && <small className="field-error">{errors.phone}</small>}
          </label>
          <label className="form-field">
            <span>Course <b>*</b></span>
            <select name="course" value={form.course} onChange={handleChange}>
              <option value="">Select a course</option>
              {courses.map((course) => <option key={course} value={course}>{course}</option>)}
            </select>
            {errors.course && <small className="field-error">{errors.course}</small>}
          </label>
        </div>
        <div className="form-actions">
          <Button to="/students" variant="secondary">Cancel</Button>
          <Button type="submit" disabled={submitted}>Add Student</Button>
        </div>
      </form>
    </section>
  )
}

export default AddStudent
