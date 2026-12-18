import { useState } from 'react'
import SearchBox from '../components/SearchBox'

const popularRoutes = [
  { from: 'Mumbai', to: 'Delhi' },
  { from: 'Mumbai', to: 'Kolkata' },
  { from: 'Delhi', to: 'Jaipur' },
  { from: 'Mumbai', to: 'Pune' },
  { from: 'Delhi', to: 'Lucknow' },
]

function Home({ onSearch }) {
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [message, setMessage] = useState('')
  const [recent, setRecent] = useState(() => {
    const saved = localStorage.getItem('recentSearches')
    return saved ? JSON.parse(saved) : []
  })

  const doSearch = (from, to) => {
    const route = { from, to }
    const updated = [route, ...recent.filter(r => !(r.from === from && r.to === to))].slice(0, 5)
    setRecent(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
    onSearch({ source: from, destination: to, date })
  }

  const handleSearch = () => {
    if (!source.trim() || !destination.trim()) {
      setMessage('Please enter both From and To stations')
      return
    }
    doSearch(source.trim(), destination.trim())
  }

  const selectRoute = (route) => {
    setSource(route.from)
    setDestination(route.to)
    setMessage('')
  }

  const chip = (route, filled) => (
    <button
      key={route.from + route.to}
      onClick={() => filled ? doSearch(route.from, route.to) : selectRoute(route)}
      style={{
        background: filled ? '#fff3e0' : (source === route.from && destination === route.to ? '#1a3a6b' : '#eef3fb'),
        color: filled ? '#a3540a' : (source === route.from && destination === route.to ? 'white' : '#1a3a6b'),
        border: '1px solid #c5d0e4',
        borderRadius: '20px',
        padding: '7px 14px',
        fontSize: '13px',
      }}
    >
      {filled ? '🕐 ' : ''}{route.from} → {route.to}
    </button>
  )

  return (
    <div>
      <div className="hero" style={{ minHeight: 'calc(100vh - 70px)', alignItems: 'center' }}>
        <div>
          <SearchBox
            source={source}
            setSource={setSource}
            destination={destination}
            setDestination={setDestination}
            date={date}
            setDate={setDate}
            onSearch={handleSearch}
          />
          {message && <p className="message">{message}</p>}

          {recent.length > 0 && (
            <>
              <p style={{ textAlign: 'center', color: '#555', margin: '18px 0 10px', fontSize: '14px' }}>
                Recent Searches
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {recent.map(route => chip(route, true))}
              </div>
            </>
          )}

          <p style={{ textAlign: 'center', color: '#555', margin: '18px 0 10px', fontSize: '14px' }}>
            Popular Routes
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {popularRoutes.map(route => chip(route, false))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home