import { useEffect, useState } from 'react'
import { initialStudents } from '../data/students'

const STORAGE_KEY = 'student-dashboard-students'

export function useStudents() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialStudents
    } catch {
      return initialStudents
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  const addStudent = (student) => {
    setStudents((current) => [
      {
        ...student,
        id: String(Date.now()),
        status: 'Active',
        joinedAt: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ])
  }

  return { students, addStudent }
}
