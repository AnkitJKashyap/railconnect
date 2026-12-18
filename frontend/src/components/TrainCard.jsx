import { useState, useEffect } from 'react'

function TrainCard({ train, journeyDate, onBook }) {
  const [selectedClass, setSelectedClass] = useState(null)
  const [availability, setAvailability] = useState({})

  const dep = train.departureTime.slice(0, 5)
  const arr = train.arrivalTime.slice(0, 5)

  const toMinutes = (t) => {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m
  }
  let diff = toMinutes(arr) - toMinutes(dep)
  if (diff < 0) diff += 24 * 60
  const duration = Math.floor(diff / 60) + 'h ' + (diff % 60) + 'm'

  const classes = [
    { code: 'SL', backendCode: 'SLEEPER', name: 'Sleeper', fare: train.fareSleeper },
    { code: '3A', backendCode: 'AC3', name: 'AC 3 Tier', fare: train.fareAc3 },
    { code: '2A', backendCode: 'AC2', name: 'AC 2 Tier', fare: train.fareAc2 }
  ]

  useEffect(() => {
    if (!journeyDate) return
    classes.forEach(c => {
      fetch('http://localhost:8080/api/bookings/availability?trainId=' + train.id +
            '&date=' + journeyDate + '&travelClass=' + c.backendCode)
        .then(res => res.json())
        .then(data => setAvailability(prev => ({ ...prev, [c.code]: data.status })))
        .catch(() => {})
    })
  }, [train.id, journeyDate])

  return (
    <div className="train-card">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3>{train.trainName} ({train.trainNumber})</h3>
        <span style={{ color: '#666', fontSize: '14px' }}>
          Runs On: <b style={{ color: '#213d77' }}>M T W T F S S</b>
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '12px 0' }}>
        <div>
          <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{dep}</div>
          <div style={{ color: '#555' }}>
            {train.source}{train.sourceCode ? ' (' + train.sourceCode + ')' : ''}
          </div>
        </div>

        <div style={{ flex: 1, textAlign: 'center', color: '#888', fontSize: '13px' }}>
          {duration}{train.distance ? ' | ' + train.distance + ' KM' : ''}
          <div style={{ borderTop: '2px solid #c5d0e4', marginTop: '4px' }}></div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{arr}</div>
          <div style={{ color: '#555' }}>
            {train.destination}{train.destinationCode ? ' (' + train.destinationCode + ')' : ''}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {classes.map(c => {
          const status = availability[c.code] || 'Checking...'
          const isWaiting = status.startsWith('WL')
          return (
            <div
              key={c.code}
              onClick={() => setSelectedClass(c.code)}
              style={{
                border: selectedClass === c.code ? '2px solid #f58220' : '1px solid #c5d0e4',
                borderRadius: '6px',
                padding: '10px 16px',
                cursor: 'pointer',
                minWidth: '150px',
                background: selectedClass === c.code ? '#fff7ef' : 'white'
              }}
            >
              <div><b>{c.code}</b> &nbsp; ₹{c.fare}</div>
              <div style={{ color: isWaiting ? 'red' : 'green', fontSize: '14px', fontWeight: 'bold' }}>
                {status}
              </div>
            </div>
          )
        })}
      </div>

      {selectedClass && (
        <button
          className="book-btn"
          style={{ marginTop: '14px' }}
          onClick={() => onBook(train, selectedClass === '2A' ? 'AC2' : selectedClass === '3A' ? 'AC3' : 'SLEEPER')}
        >
          Book Now
        </button>
      )}
    </div>
  )
}

export default TrainCard