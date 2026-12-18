const BASE = 'http://localhost:8080/api'

export const getAllTrains = () =>
  fetch(`${BASE}/trains`).then(res => res.json())

export const searchTrains = (source, destination) =>
  fetch(`${BASE}/trains/search?source=${source}&destination=${destination}`)
    .then(res => res.json())

export const registerUser = (user) =>
  fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  }).then(async res => {
    const data = await res.json()
    if (!res.ok) throw new Error(data.message)
    return data
  })

export const loginUser = (email, password) =>
  fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }).then(async res => {
    const data = await res.json()
    if (!res.ok) throw new Error(data.message)
    return data
  })

  export const bookTicket = (booking) =>
  fetch(`${BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  }).then(async res => {
    const data = await res.json()
    if (!res.ok) throw new Error(data.message)
    return data
  })

  export const forgotPassword = (email, newPassword) =>
  fetch(`${BASE}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, newPassword })
  }).then(async res => {
    const data = await res.json()
    if (!res.ok) throw new Error(data.message)
    return data
  })

  export const getMyBookings = (userId) =>
  fetch(`${BASE}/bookings/user/${userId}`).then(res => res.json())

export const cancelBooking = (bookingId) =>
  fetch(`${BASE}/bookings/cancel/${bookingId}`, { method: 'PUT' })
    .then(async res => {
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      return data
    })