'use client'
import { useState } from 'react'
import { useAddresses } from '@/components/context/AddressContext'
import { v4 as uuidv4 } from 'uuid'

export default function AddressesPage() {
  const { addresses, loading, addAddress, removeAddress } = useAddresses()
  const [name, setName] = useState('')
  const [details, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')

  const handleAdd = async () => {
    if (!name || !details || !city || !phone) return
    await addAddress({ id: uuidv4(), name, details, city, phone })
    setName(''); setStreet(''); setCity(''); setPhone('')
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Addresses</h1>

      <div className="mb-6 flex flex-col gap-2">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded"/>
        <input placeholder="Street" value={details} onChange={e => setStreet(e.target.value)} className="border p-2 rounded"/>
        <input placeholder="City" value={city} onChange={e => setCity(e.target.value)} className="border p-2 rounded"/>
        <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} className="border p-2 rounded"/>
        <button onClick={handleAdd} disabled={loading} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
          {loading ? 'Processing...' : 'Add Address'}
        </button>
      </div>

      <ul className="space-y-3">
        {addresses.length === 0 && <p className="text-gray-500">No addresses yet.</p>}
        {addresses.map(addr => (
          <li key={addr.id} className="border p-3 rounded shadow-sm flex justify-between items-center">
            <div>
              <p className="font-semibold">{addr.name}</p>
              <p className="text-sm text-gray-600">{addr.details}, {addr.city}</p>
              <p className="text-sm text-gray-600">{addr.phone}</p>
            </div>
            <button onClick={() => removeAddress(addr.id)} disabled={loading} className="bg-red-500 text-white p-1 rounded hover:bg-red-600 transition">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
