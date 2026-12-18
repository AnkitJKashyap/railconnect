import { useState, useEffect } from 'react'
import { getMyBookings } from '../services/api'

function seatOf(booking) {
  if (booking.bookingStatus === 'WAITING') return 'WL/' + booking.waitlistNumber
  if (booking.bookingStatus === 'CANCELLED') return 'CANCELLED'
  if (!booking.seatNumber) return 'CNF'
  return 'CNF/' + booking.coach + '/' + booking.seatNumber + '/' + booking.berth
}

function classNameOf(code) {
  return code === 'AC2' ? '2A' : code === 'AC3' ? '3A' : 'SL'
}

function amountInWords(num) {
  const ones = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE',
    'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN',
    'SEVENTEEN', 'EIGHTEEN', 'NINETEEN']
  const tens = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY']
  num = Math.round(num)
  if (num === 0) return 'ZERO ONLY'
  let words = ''
  if (num >= 1000) { words += ones[Math.floor(num / 1000)] + ' THOUSAND '; num %= 1000 }
  if (num >= 100) { words += ones[Math.floor(num / 100)] + ' HUNDRED '; num %= 100 }
  if (num >= 20) { words += tens[Math.floor(num / 10)] + ' '; num %= 10 }
  if (num > 0) words += ones[num] + ' '
  return words.trim() + ' ONLY'
}

function MyBookings({ user }) {
  const [bookings, setBookings] = useState([])
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('upcoming')

  const load = () => {
    getMyBookings(user.id).then(data => setBookings(data))
  }

  useEffect(load, [])

  const handleCancel = (group) => {
    if (!window.confirm('Are you sure you want to cancel this ticket?')) return
    fetch('http://localhost:8080/api/bookings/cancel-pnr/' + group[0].pnr, { method: 'PUT' })
      .then(res => res.json().then(data => {
        if (!res.ok) throw new Error(data.message || 'Cancel failed')
        setMessage('Ticket cancelled successfully')
        load()
      }))
      .catch(e => setMessage(e.message))
  }

  const handlePrint = (group) => {
    const first = group[0]
    const totalFare = group.reduce((sum, b) => sum + b.fare, 0)
    const convenienceFee = 35
    const ticketFare = totalFare - convenienceFee
    const adults = group.filter(b => b.passengerAge >= 12).length
    const children = group.length - adults
    const transactionId = '10000' + String(first.id).padStart(10, '0')
    const bookingId = 'TRN' + first.pnr
    const invoiceId = 'TR' + String(first.id).padStart(8, '0')
    const bookingTime = first.bookingTime
      ? first.bookingTime.replace('T', ' ').slice(0, 19)
      : first.journeyDate
    const fromStation = first.train.source.toUpperCase() +
      (first.train.sourceCode ? ' - ' + first.train.sourceCode : '')
    const toStation = first.train.destination.toUpperCase() +
      (first.train.destinationCode ? ' - ' + first.train.destinationCode : '')
    const distance = first.train.distance ? first.train.distance + ' KM' : 'N/A'
    const qrData = encodeURIComponent('PNR:' + first.pnr + ' Train:' + first.train.trainNumber +
      ' ' + first.train.source + ' to ' + first.train.destination + ' Date:' + first.journeyDate)

    const passengerRows = group.map((b, i) =>
      '<tr><td>' + (i + 1) + '.</td><td>' + b.passengerName + '</td><td>' + b.passengerAge +
      '</td><td>' + b.passengerGender + '</td><td>' + seatOf(b) + '</td><td>' + seatOf(b) + '</td></tr>'
    ).join('')

    const fareRow = (no, desc, amount) =>
      '<tr><td>' + no + '</td><td>' + desc + '</td><td>' + amount.toFixed(2) +
      '</td><td>' + amountInWords(amount) + '</td></tr>'

    const win = window.open('', '_blank')
    win.document.write(`
      <html>
      <head><title>RailConnect E-Ticket - ${first.pnr}</title></head>
      <body style="font-family: Arial; font-size: 13px; color: #111; padding: 20px 30px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="font-size: 26px;">🚂</div>
          <div style="font-size: 17px; font-weight: bold;">RailConnect E-Ticketing Service</div>
          <div style="font-size: 26px;">🚂</div>
        </div>
        <p style="font-weight: bold; margin: 8px 0;">Electronic Reservation Slip (Personal User)</p>
        <hr style="border: 1px solid #333;">

        <div style="display: flex; gap: 20px;">
          <ul style="flex: 1; margin: 0; padding-left: 16px; font-size: 11.5px; line-height: 1.5;">
            <li>You can travel on e-ticket sent on SMS or take a Virtual Reservation Message (VRM) along with any one of the prescribed ID in original. Please do not print the ERS unless extremely necessary. This ticket will be valid with an ID proof in original. Please carry original identity proof. If found travelling without original ID proof, passenger will be treated as without ticket and charged as per extant Railway Rules.</li>
            <li>Only confirmed/RAC/Partially confirmed E-ticket is valid for travel. Fully Waitlisted E-ticket is invalid for travel if it remains fully waitlisted after preparation of chart and the refund of the booking amount shall be credited to the account used for payment for booking of the ticket. Travelling on a fully waitlisted E-ticket is illegal.</li>
            <li>Valid ID to be presented during train journey by one of the passengers booked on an e-ticket: Voter Identity Card / Passport / PAN Card / Driving Licence / Photo ID card issued by Central / State Govt. / Public Sector Undertakings of State / Central Government District Administrations, Municipal bodies and Panchayat Administrations / Student Identity Card with photograph issued by recognized School or College for their students / Nationalized Bank Passbook with photograph / Credit cards issued by Banks with laminated photograph / Aadhaar Card.</li>
            <li>Service Accounting Code (SAC) 996411, Local land transport services of passengers by railways for distance upto 150 Kms. Service Accounting Code (SAC) 996421, Long distance transport services of passengers through rail network for distance beyond 150 Kms.</li>
            <li>General rules/information for a ticket passenger have to be studied by the customer for cancellation & refund.</li>
          </ul>
          <div style="text-align: center;">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${qrData}" width="130" height="130">
          </div>
        </div>

        <table border="1" cellspacing="0" cellpadding="6" style="width: 100%; border-collapse: collapse; margin-top: 18px; font-size: 13px;">
          <tr>
            <td><b>PNR No:</b> ${first.pnr}</td>
            <td><b>Train No. & Name:</b> ${first.train.trainNumber}/${first.train.trainName.toUpperCase()}</td>
            <td><b>Quota:</b> GN</td>
          </tr>
          <tr>
            <td><b>Transaction ID:</b> ${transactionId}</td>
            <td><b>Date & Time of Booking:</b> ${bookingTime}</td>
            <td><b>Class of Travel:</b> ${classNameOf(first.travelClass)}</td>
          </tr>
          <tr>
            <td><b>From:</b> ${fromStation}</td>
            <td><b>Date of Journey:</b> ${first.journeyDate}</td>
            <td><b>To:</b> ${toStation}</td>
          </tr>
          <tr>
            <td><b>Boarding:</b> ${fromStation}</td>
            <td><b>Date of Boarding:</b> ${first.journeyDate}</td>
            <td><b>Scheduled Departure:</b> ${first.train.departureTime.slice(0, 5)}</td>
          </tr>
          <tr>
            <td><b>Resv. Upto:</b> ${toStation}</td>
            <td><b>Scheduled Arrival:</b> ${first.train.arrivalTime.slice(0, 5)}</td>
            <td><b>${adults} Adults, ${children} Children</b></td>
          </tr>
          <tr>
            <td><b>Passenger Mobile No:</b> ${user.phone || user.mobile || 'N/A'}</td>
            <td><b>Note:</b> N/A</td>
            <td><b>Distance:</b> ${distance}</td>
          </tr>
          <tr><td colspan="3"><b>Passenger Address:</b> N/A</td></tr>
          <tr><td colspan="3"><b>RailConnect Booking Id:</b> ${bookingId}</td></tr>
          <tr><td colspan="3"><b>RailConnect Invoice Id:</b> ${invoiceId}</td></tr>
        </table>

        <h3 style="margin: 22px 0 8px;">Passenger Details</h3>
        <table border="1" cellspacing="0" cellpadding="6" style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <th align="left">S.No.</th><th align="left">Name</th><th align="left">Age</th>
            <th align="left">Gender</th><th align="left">Booking Status</th><th align="left">Current Status</th>
          </tr>
          ${passengerRows}
        </table>

        <h3 style="margin: 22px 0 8px;">Fare Details</h3>
        <table border="1" cellspacing="0" cellpadding="6" style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <th align="left">S.No.</th><th align="left">Description</th>
            <th align="left">Amount (in Rupees)</th><th align="left">Amount (in Words)</th>
          </tr>
          ${fareRow(1, 'Ticket Fare**', ticketFare)}
          ${fareRow(2, 'Convenience Fee (Incl. of GST)', convenienceFee)}
          ${fareRow(3, 'AGENT SERVICE CHARGE(Incl. GST)', 0)}
          ${fareRow(4, 'PAYMENT GATEWAY CHARGE', 0)}
          ${fareRow(5, 'Total', totalFare)}
        </table>
      </body>
      </html>
    `)
    win.document.close()
    setTimeout(() => win.print(), 600)
  }

  const groups = {}
  bookings.forEach(b => {
    if (!groups[b.pnr]) groups[b.pnr] = []
    groups[b.pnr].push(b)
  })

  const today = new Date().toISOString().slice(0, 10)

  const filtered = Object.values(groups).filter(group => {
    const first = group[0]
    const isCancelled = group.every(b => b.bookingStatus === 'CANCELLED')
    if (tab === 'cancelled') return isCancelled
    if (tab === 'completed') return !isCancelled && first.journeyDate < today
    return !isCancelled && first.journeyDate >= today
  })

  const tabStyle = (name) => ({
    padding: '9px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '15px',
    background: tab === name ? '#1a3a6b' : 'white',
    color: tab === name ? 'white' : '#1a3a6b'
  })

  const label = { color: '#777', fontSize: '12px', textTransform: 'uppercase' }
  const value = { fontWeight: 'bold', fontSize: '15px' }

  return (
    <div className="train-list" style={{ paddingTop: '25px', marginTop: 0 }}>
      <h2 style={{ color: '#1a3a6b' }}>My Bookings</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button style={tabStyle('upcoming')} onClick={() => setTab('upcoming')}>Upcoming</button>
        <button style={tabStyle('cancelled')} onClick={() => setTab('cancelled')}>Cancelled</button>
        <button style={tabStyle('completed')} onClick={() => setTab('completed')}>Completed</button>
      </div>

      {message && <p className="message">{message}</p>}
      {filtered.length === 0 && <p>No bookings in this section</p>}

      {filtered.map(group => {
        const first = group[0]
        const totalFare = group.reduce((sum, b) => sum + b.fare, 0)
        const isCancelled = group.every(b => b.bookingStatus === 'CANCELLED')
        const isWaiting = group.some(b => b.bookingStatus === 'WAITING')
        const badge = isCancelled ? 'CANCELLED' : isWaiting ? 'WAITING LIST' : 'CONFIRMED'
        const badgeColor = isCancelled ? '#c0392b' : isWaiting ? '#e67e22' : '#2e7d32'

        return (
          <div key={first.pnr} style={{
            background: 'white', borderRadius: '12px', overflow: 'hidden',
            boxShadow: '0 4px 16px rgba(26,58,107,0.15)', marginBottom: '22px',
            borderTop: '4px solid #e65100'
          }}>
            <div style={{
              background: '#1a3a6b', color: 'white', padding: '12px 18px',
              display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px'
            }}>
              <span><b>PNR:</b> {first.pnr}</span>
              <span style={{
                background: badgeColor,
                padding: '2px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold'
              }}>
                {badge}
              </span>
            </div>

            <div style={{ padding: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '18px' }}>
                <div>
                  <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{first.train.departureTime.slice(0, 5)}</div>
                  <div style={{ color: '#555' }}>
                    {first.train.source}{first.train.sourceCode ? ' (' + first.train.sourceCode + ')' : ''}
                  </div>
                </div>
                <div style={{ flex: 1, textAlign: 'center', color: '#888', fontSize: '13px' }}>
                  {first.train.trainNumber} - {first.train.trainName}
                  <div style={{ borderTop: '2px dashed #c5d0e4', marginTop: '6px' }}></div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{first.train.arrivalTime.slice(0, 5)}</div>
                  <div style={{ color: '#555' }}>
                    {first.train.destination}{first.train.destinationCode ? ' (' + first.train.destinationCode + ')' : ''}
                  </div>
                </div>
              </div>

              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '14px', background: '#f4f7fc', borderRadius: '8px', padding: '14px', marginBottom: '16px'
              }}>
                <div><div style={label}>Date of Journey</div><div style={value}>{first.journeyDate}</div></div>
                <div><div style={label}>Class</div><div style={value}>{classNameOf(first.travelClass)}</div></div>
                <div><div style={label}>Quota</div><div style={value}>General (GN)</div></div>
                <div><div style={label}>Boarding At</div><div style={value}>{first.train.source}</div></div>
                <div><div style={label}>Total Fare</div><div style={value}>₹{totalFare}</div></div>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#eef3fb', textAlign: 'left' }}>
                    <th style={{ padding: '8px' }}>Sr.</th>
                    <th style={{ padding: '8px' }}>Passenger</th>
                    <th style={{ padding: '8px' }}>Age / Gender</th>
                    <th style={{ padding: '8px' }}>Booking Status</th>
                  </tr>
                </thead>
                <tbody>
                  {group.map((b, i) => (
                    <tr key={b.id} style={{ borderTop: '1px solid #e3e9f4' }}>
                      <td style={{ padding: '8px' }}>{i + 1}</td>
                      <td style={{ padding: '8px' }}>{b.passengerName}</td>
                      <td style={{ padding: '8px' }}>{b.passengerAge} / {b.passengerGender}</td>
                      <td style={{
                        padding: '8px', fontWeight: 'bold',
                        color: b.bookingStatus === 'CANCELLED' ? '#c0392b'
                          : b.bookingStatus === 'WAITING' ? '#e67e22' : '#2e7d32'
                      }}>
                        {seatOf(b)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
                <button className="book-btn" onClick={() => handlePrint(group)}>
                  🖨️ Print Ticket
                </button>
                {tab === 'upcoming' && (
                  <button className="cancel-btn" onClick={() => handleCancel(group)}>
                    Cancel Ticket
                  </button>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MyBookings