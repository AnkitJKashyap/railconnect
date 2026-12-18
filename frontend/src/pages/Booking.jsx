import { useState } from 'react'
import { bookTicket } from '../services/api'

function Booking({ train, user, initialDate, initialClass, goHome }) {
  const [passengers, setPassengers] = useState([
    { name: user.name, age: '', gender: 'Male', berth: 'No Preference' }
  ])
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)
  const [step, setStep] = useState('details')
  const [payMethod, setPayMethod] = useState('UPI')
  const [payInput, setPayInput] = useState('')
  const [paying, setPaying] = useState(false)

  const journeyDate = initialDate
  const travelClass = initialClass || 'SLEEPER'

  const fare = travelClass === 'AC2' ? train.fareAc2
    : travelClass === 'AC3' ? train.fareAc3
    : train.fareSleeper

  const className = travelClass === 'AC2' ? 'AC 2 Tier (2A)'
    : travelClass === 'AC3' ? 'AC 3 Tier (3A)' : 'Sleeper (SL)'

  const totalFare = fare * passengers.length

  const changePassenger = (index, field, value) => {
    const updated = [...passengers]
    updated[index] = { ...updated[index], [field]: value }
    setPassengers(updated)
  }

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: '', age: '', gender: 'Male', berth: 'No Preference' }])
    }
  }

  const removePassenger = (index) => {
    setPassengers(passengers.filter((_, i) => i !== index))
  }

  const goToPayment = () => {
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i]
      if (!p.name.trim()) {
        setError('Please enter the name of passenger ' + (i + 1))
        return
      }
      if (!p.age || Number(p.age) < 1 || Number(p.age) > 120) {
        setError('Please enter a valid age for passenger ' + (i + 1))
        return
      }
    }
    setError('')
    setStep('payment')
    window.scrollTo(0, 0)
  }

  const handlePay = () => {
    if (payMethod === 'UPI' && !payInput.includes('@')) {
      setError('Please enter a valid UPI ID, for example yourname@okhdfc')
      return
    }
    if (payMethod === 'CARD' && payInput.replace(/\s/g, '').length < 16) {
      setError('Please enter the full 16 digit card number')
      return
    }
    setError('')
    setPaying(true)

    setTimeout(() => {
      bookTicket({
        userId: user.id,
        trainId: train.id,
        passengers: passengers.map(p => ({
          name: p.name.trim(), age: Number(p.age), gender: p.gender
        })),
        journeyDate,
        travelClass
      })
        .then(bookings => setDone(bookings))
        .catch(e => {
          setError(e.message)
          setPaying(false)
        })
    }, 1500)
  }

  if (done) {
    return (
      <div className="train-list" style={{ paddingTop: '25px', marginTop: 0 }}>
        <div className="train-card">
          <h2 style={{ color: 'green' }}>✅ Ticket Booked Successfully</h2>
          <p><b>PNR:</b> {done[0].pnr}</p>
          <p><b>Train:</b> {done[0].train.trainNumber} - {done[0].train.trainName}</p>
          <p><b>Journey:</b> {done[0].train.source} → {done[0].train.destination} | {done[0].journeyDate} | {done[0].travelClass}</p>
          {done.map(b => (
            <p key={b.id}>{b.passengerName}, {b.passengerAge} yrs, {b.passengerGender} - <b style={{ color: 'green' }}>{b.bookingStatus}</b></p>
          ))}
          <p><b>Total Fare Paid:</b> ₹{done.reduce((sum, b) => sum + b.fare, 0)}</p>
          <button onClick={goHome}>Go to Home</button>
        </div>
      </div>
    )
  }

  if (step === 'payment') {
    const methodButton = (name, label) => (
      <button
        onClick={() => { setPayMethod(name); setPayInput(''); setError('') }}
        style={{
          flex: 1,
          background: payMethod === name ? '#1a3a6b' : 'white',
          color: payMethod === name ? 'white' : '#1a3a6b',
          border: '1px solid #c5d0e4',
          padding: '12px',
          fontSize: '15px',
        }}
      >
        {label}
      </button>
    )

    return (
      <div className="train-list" style={{ paddingTop: '25px', marginTop: 0 }}>
        <span onClick={() => setStep('details')} style={{ cursor: 'pointer', color: '#1a3a6b', fontWeight: 'bold' }}>
          ← Back
        </span>

        <div className="train-card" style={{ marginTop: '15px' }}>
          <h3>Payment</h3>
          <p>{train.trainName} ({train.trainNumber})</p>
          <p style={{ color: '#555' }}>
            {train.source} → {train.destination} | {journeyDate} | {className} | {passengers.length} passenger(s)
          </p>
          <p style={{ fontSize: '20px' }}><b>Amount to Pay: ₹{totalFare}</b></p>
        </div>

        <div className="train-card">
          <h3>Choose Payment Method</h3>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
            {methodButton('UPI', '📱 UPI')}
            {methodButton('CARD', '💳 Card')}
          </div>

          {payMethod === 'UPI' ? (
            <input placeholder="yourname@okhdfc" value={payInput} style={{ width: '100%' }}
              onChange={e => setPayInput(e.target.value)} />
          ) : (
            <input placeholder="1234 5678 9012 3456" value={payInput} style={{ width: '100%' }}
              onChange={e => setPayInput(e.target.value)} />
          )}

          {error && <p className="message">{error}</p>}

          <button onClick={handlePay} disabled={paying}
            style={{ width: '100%', padding: '14px', fontSize: '16px', marginTop: '18px', opacity: paying ? 0.6 : 1 }}>
            {paying ? 'Processing Payment...' : 'Pay ₹' + totalFare}
          </button>
          <p style={{ textAlign: 'center', color: '#888', fontSize: '13px' }}>
            🔒 This is a demo payment. No real money will be deducted.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="train-list" style={{ paddingTop: '25px', marginTop: 0 }}>
      <div className="train-card">
        <h3>{train.trainName} ({train.trainNumber})</h3>
        <p style={{ fontSize: '17px' }}>
          <b>{train.departureTime.slice(0, 5)}</b> {train.source}
          &nbsp;→&nbsp;
          <b>{train.arrivalTime.slice(0, 5)}</b> {train.destination}
        </p>
        <p style={{ color: '#555' }}>
          Date: <b style={{ color: '#222' }}>{journeyDate}</b>
          &nbsp;|&nbsp; Class: <b style={{ color: '#222' }}>{className}</b>
          &nbsp;|&nbsp; Fare: <b style={{ color: '#222' }}>₹{fare}</b>
        </p>
      </div>

      <div className="train-card">
        <h3>Passenger Details</h3>
        {passengers.map((p, index) => (
          <div key={index} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px', alignItems: 'center' }}>
            <b style={{ width: '25px' }}>{index + 1}.</b>
            <input placeholder="Passenger name" value={p.name} style={{ flex: 2, minWidth: '180px' }}
              onChange={e => changePassenger(index, 'name', e.target.value)} />
            <input placeholder="Age" type="number" value={p.age} style={{ width: '80px' }}
              onChange={e => changePassenger(index, 'age', e.target.value)} />
            <select value={p.gender} onChange={e => changePassenger(index, 'gender', e.target.value)}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <select value={p.berth} onChange={e => changePassenger(index, 'berth', e.target.value)}>
              <option>No Preference</option>
              <option>Lower</option>
              <option>Middle</option>
              <option>Upper</option>
              <option>Side Lower</option>
              <option>Side Upper</option>
            </select>
            {passengers.length > 1 && (
              <span onClick={() => removePassenger(index)}
                style={{ cursor: 'pointer', color: '#c0392b', fontSize: '20px' }}>✕</span>
            )}
          </div>
        ))}
        {passengers.length < 6 && (
          <span onClick={addPassenger} style={{ cursor: 'pointer', color: '#213d77', fontWeight: 'bold' }}>
            + Add Passenger
          </span>
        )}
      </div>

      <div className="train-card">
        <h3>Fare Details</h3>
        <p>Ticket Fare ({className}) : ₹{fare} × {passengers.length} = ₹{totalFare}</p>
        <p>Convenience Fee : ₹0</p>
        <p style={{ fontSize: '18px' }}><b>Total Fare : ₹{totalFare}</b></p>
        {error && <p className="message">{error}</p>}
        <button onClick={goToPayment} style={{ padding: '12px 40px', fontSize: '16px' }}>
          Continue to Payment
        </button>
      </div>
    </div>
  )
}

export default Booking