import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import AddStudent from './pages/AddStudent'
import StudentDetails from './pages/StudentDetails'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { useStudents } from './hooks/useStudents'
import './App.css'

function App() {
  const { students, addStudent } = useStudents()

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard students={students} />} />
          <Route path="/students" element={<Students students={students} />} />
          <Route path="/students/add" element={<AddStudent onAddStudent={addStudent} />} />
          <Route path="/students/:id" element={<StudentDetails students={students} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
