function Header({ user, setPage, onLogout }) {
  const link = { cursor: 'pointer', color: 'white', fontSize: '15px' }
  return (
    <header className="header">
      <h1 onClick={() => setPage('home')} style={{ cursor: 'pointer', margin: 0, fontSize: '24px' }}>
        🚂 RailConnect
      </h1>
      <div className="nav" style={{ display: 'flex', gap: '25px', alignItems: 'center', marginLeft: 'auto' }}>
        <span style={link} onClick={() => setPage('home')}>HOME</span>
        {user ? (
          <>
            <span style={{ color: '#ffd9b3' }}>Namaste, {user.name}</span>
            <span style={link} onClick={() => setPage('mybookings')}>MY BOOKINGS</span>
            <span style={link} onClick={onLogout}>LOGOUT</span>
          </>
        ) : (
          <>
            <span style={link} onClick={() => setPage('login')}>LOGIN</span>
            <span style={link} onClick={() => setPage('register')}>REGISTER</span>
          </>
        )}
      </div>
    </header>
  )
}

export default Header