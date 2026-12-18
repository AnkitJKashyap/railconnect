import { useState, useEffect } from 'react'

function AvailabilityBadge({ trainId, date, travelClass }) {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    if (!date) { setStatus('Select date'); return }
    setStatus('Checking...')
    fetch('http://localhost:8080/api/bookings/availability?trainId=' + trainId +
          '&date=' + date + '&travelClass=' + travelClass)
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus('N/A'))
  }, [trainId, date, travelClass])

  const isWaiting = status.startsWith('WL')
  return (
    <span style={{
      background: isWaiting ? '#fdecea' : '#e8f5e9',
      color: isWaiting ? '#c0392b' : '#2e7d32',
      padding: '3px 12px', borderRadius: '12px',
      fontSize: '13px', fontWeight: 'bold'
    }}>
      {status}
    </span>
  )
}

export default AvailabilityBadge