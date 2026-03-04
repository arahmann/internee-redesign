// src/App.jsx
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

// Pages – adjust paths if your folder structure is different
import Home from './pages/Home'
import Internships from './pages/Internships'
import Tasks from './pages/Tasks'
import Courses from './pages/Courses'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index path="/" element={<Home />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 404 */}
        <Route path="*" element={
          <div className="flex items-center justify-center min-h-screen">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-gray-200">
              404 - Page Not Found
            </h1>
          </div>
        } />
      </Route>
    </Routes>
  )
}

export default App