const stations = [
  'Mumbai', 'Delhi', 'Kolkata', 'Chennai', 'Bengaluru', 'Hyderabad',
  'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Patna', 'Bhopal',
  'Indore', 'Nagpur', 'Surat', 'Kanpur', 'Varanasi', 'Agra',
  'Goa', 'Kochi', 'Thiruvananthapuram', 'Guwahati', 'Bhubaneswar',
  'Ranchi', 'Raipur', 'Chandigarh', 'Amritsar', 'Dehradun', 'Jammu'
]

function SearchBox({ source, setSource, destination, setDestination, date, setDate, onSearch }) {
  const swap = () => {
    setSource(destination)
    setDestination(source)
  }

  return (
    <div className="search-box" style={{ flexDirection: 'column', padding: 0 }}>
      <h2 style={{ color: '#213d77', margin: '0 0 15px', textAlign: 'center' }}>BOOK TICKET</h2>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%' }}>
        <input placeholder="From (Mumbai)" value={source} list="station-list"
          style={{ flex: 1, width: 'auto', minWidth: 0 }}
          onChange={e => setSource(e.target.value)} />
        <span onClick={swap} style={{ cursor: 'pointer', fontSize: '20px', color: '#213d77' }}>⇄</span>
        <input placeholder="To (Delhi)" value={destination} list="station-list"
          style={{ flex: 1, width: 'auto', minWidth: 0 }}
          onChange={e => setDestination(e.target.value)} />
      </div>

      <datalist id="station-list">
        {stations.map(station => (
          <option key={station} value={station} />
        ))}
      </datalist>

      <input type="date" value={date} style={{ width: '100%' }}
        min={new Date().toISOString().slice(0, 10)}
        max={new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)}
        onChange={e => setDate(e.target.value)} />

      <button onClick={onSearch} style={{ width: '100%', padding: '14px', fontSize: '17px' }}>
        Search
      </button>
    </div>
  )
}

export default SearchBox