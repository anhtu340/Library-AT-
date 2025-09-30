import { useState, useEffect } from 'react'
import AuthPage from './pages/auth/AuthPage'
import AdminLayout from './pages/admin/AdminLayout'
import LibrarianLayout from './pages/librarian/LibrarianLayout'

function App() {
  const [currentPage, setCurrentPage] = useState('auth')

  useEffect(() => {
    // Lấy đường dẫn hiện tại
    const path = window.location.pathname
    
    if (path === '/admin' || path === '/admin/') {
      setCurrentPage('admin')
    } else if (path === '/librarian' || path === '/librarian/') {
      setCurrentPage('librarian')
    } else {
      setCurrentPage('auth')
    }
  }, [])

  // Hàm để chuyển trang (có thể gọi từ console hoặc button)
  const navigateTo = (page) => {
    setCurrentPage(page)
    if (page === 'admin') {
      window.history.pushState({}, '', '/admin')
    } else if (page === 'librarian') {
      window.history.pushState({}, '', '/librarian')
    } else {
      window.history.pushState({}, '', '/')
    }
  }

  // Thêm vào window để có thể gọi từ console
  window.navigateTo = navigateTo

  return (
    <div className="min-h-screen">
      {currentPage === 'auth' ? (
        <AuthPage onLogin={() => navigateTo('admin')} />
      ) : currentPage === 'admin' ? (
        <AdminLayout onLogout={() => navigateTo('auth')} />
      ) : (
        <LibrarianLayout onLogout={() => navigateTo('auth')} />
      )}
    </div>
  )
}

export default App
