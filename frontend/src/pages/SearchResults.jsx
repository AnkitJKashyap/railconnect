import { useState, useEffect } from 'react'
import TrainCard from '../components/TrainCard'
import { searchTrains } from '../services/api'

function SearchResults({ searchInfo, onBook, goHome }) {
  const [trains, setTrains] = useState([])
  const [message, setMessage] = useState('Searching for trains...')
  const [sortBy, setSortBy] = useState('departure')

  useEffect(() => {
    searchTrains(searchInfo.source, searchInfo.destination)
      .then(data => {
        setTrains(data)
        setMessage(data.length === 0 ? 'No trains found on this route' : '')
      })
      .catch(() => setMessage('Backend is not running. Please start the project in Eclipse'))
  }, [])

  const fareOf = (train) => train.fareSleeper

  const durationOf = (train) => {
    const toMinutes = (t) => {
      const [h, m] = t.slice(0, 5).split(':').map(Number)
      return h * 60 + m
    }
    let diff = toMinutes(train.arrivalTime) - toMinutes(train.departureTime)
    if (diff < 0) diff += 24 * 60
    return diff
  }

  const sortedTrains = [...trains].sort((a, b) => {
    if (sortBy === 'fare') return fareOf(a) - fareOf(b)
    if (sortBy === 'duration') return durationOf(a) - durationOf(b)
    return a.departureTime.localeCompare(b.departureTime)
  })

  const sortButton = (name, label) => (
    <button
      onClick={() => setSortBy(name)}
      style={{
        background: sortBy === name ? '#1a3a6b' : 'white',
        color: sortBy === name ? 'white' : '#1a3a6b',
        border: '1px solid #c5d0e4',
        borderRadius: '20px',
        padding: '8px 16px',
        fontSize: '14px',
      }}
    >
      {label}
    </button>
  )

  return (
    <div className="train-list" style={{ paddingTop: '25px', marginTop: 0 }}>
      <span onClick={goHome} style={{ cursor: 'pointer', color: '#1a3a6b', fontWeight: 'bold' }}>
        ← Back
      </span>

      <h2 style={{ color: '#1a3a6b', margin: '15px 0 5px' }}>
        {searchInfo.source} → {searchInfo.destination}
      </h2>
      <p style={{ color: '#555', margin: '0 0 15px' }}>
        Date: {searchInfo.date} | {trains.length} train(s) found
      </p>

      {trains.length > 1 && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px', alignItems: 'center' }}>
          <span style={{ color: '#555', fontSize: '14px' }}>Sort by:</span>
          {sortButton('departure', 'Departure Time')}
          {sortButton('fare', 'Lowest Fare')}
          {sortButton('duration', 'Shortest Journey')}
        </div>
      )}

      {message && <p className="message">{message}</p>}

      {sortedTrains.map(train => (
        <TrainCard
          key={train.id}
          train={train}
          onBook={(t, cls) => onBook(t, searchInfo.date, cls)}
        />
      ))}
    </div>
  )
}

export default SearchResults