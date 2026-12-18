function Footer({ setPage }) {
  const link = { cursor: 'pointer', color: '#c5d0e4', fontSize: '14px' }

  return (
    <footer style={{ background: '#12294d', color: 'white', padding: '35px 25px 20px', marginTop: 'auto' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ margin: '0 0 8px' }}>🚂 RailConnect</h3>
          <p style={{ color: '#c5d0e4', fontSize: '14px', margin: 0, maxWidth: '260px' }}>
            Book train tickets across India, quickly and easily.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <b>Quick Links</b>
          <span style={link} onClick={() => setPage('home')}>Home</span>
          <span style={link} onClick={() => setPage('mybookings')}>My Bookings</span>
          <span style={link} onClick={() => setPage('login')}>Login</span>
          <span style={link} onClick={() => setPage('register')}>Register</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <b>Contact</b>
          <span style={{ color: '#c5d0e4', fontSize: '14px' }}>support@railconnect.in</span>
          <span style={{ color: '#c5d0e4', fontSize: '14px' }}>1800-123-4567 (Toll Free)</span>
          <span style={{ color: '#c5d0e4', fontSize: '14px' }}>Mumbai, Maharashtra</span>
        </div>
      </div>

      <p style={{ textAlign: 'center', color: '#8fa5c4', fontSize: '13px', margin: '30px 0 0', borderTop: '1px solid #2a4a7a', paddingTop: '15px' }}>
        © 2026 RailConnect. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer