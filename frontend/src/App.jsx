import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import Login from './pages/Login'
import Register from './pages/Register'
import Booking from './pages/Booking'
import ForgotPassword from './pages/ForgotPassword'
import MyBookings from './pages/MyBookings'
import Footer from './components/Footer'
function App() {
  const [page, setPage] = useState('home')
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [selectedTrain, setSelectedTrain] = useState(null)
  const [bookingInfo, setBookingInfo] = useState({ date: '', travelClass: 'SLEEPER' })
  const [searchInfo, setSearchInfo] = useState(null)

  const handleLogin = (user) => {
    setUser(user)
    localStorage.setItem('user', JSON.stringify(user))
    setPage('home')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    setPage('home')
  }

  const handleSearch = (info) => {
    setSearchInfo(info)
    setPage('results')
  }

  const handleBook = (train, date, travelClass) => {
    if (!user) {
      setPage('login')
      return
    }
    setSelectedTrain(train)
    setBookingInfo({ date, travelClass })
    setPage('booking')
  }

  return (
    <div>
      <Header user={user} setPage={setPage} onLogout={handleLogout} />

      {page === 'home' && <Home onSearch={handleSearch} />}
      {page === 'results' && searchInfo && (
        <SearchResults
          searchInfo={searchInfo}
          onBook={handleBook}
          goHome={() => setPage('home')}
        />
      )}
      {page === 'booking' && selectedTrain && (
        <Booking
          train={selectedTrain}
          user={user}
          initialDate={bookingInfo.date}
          initialClass={bookingInfo.travelClass}
          goHome={() => setPage('home')}
        />
      )}
      {page === 'mybookings' && user && <MyBookings user={user} />}
      {page === 'login' && <Login onLogin={handleLogin} goToRegister={() => setPage('register')} goToForgot={() => setPage('forgot')} />}
      {page === 'forgot' && <ForgotPassword goToLogin={() => setPage('login')} />}
      {page === 'register' && <Register onLogin={handleLogin} goToLogin={() => setPage('login')} />}
      <Footer setPage={setPage} />
    </div>
  )
}

export default App