'use client'
import { createContext, useState, useContext, useEffect } from 'react'
import toast from 'react-hot-toast'

interface Address {
  id: string
  name: string
  details: string
  city: string
  phone: string
}

interface AddressContextType {
  addresses: Address[]
  loading: boolean
  getAddresses: () => void
  addAddress: (address: Address) => void
  removeAddress: (id: string) => void
}

const AddressContext = createContext<AddressContextType | undefined>(undefined)


export const AddressProvider = ({ children }: { children: React.ReactNode }) => {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(false)

  const getAddresses = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/profile')
      if (!res.ok) {
        if (res.status === 401) {
          setAddresses([])
          return
        }
        throw new Error('Failed to fetch addresses')
      }
      const data = await res.json()
      
      if (data.addresses && Array.isArray(data.addresses)) {
        setAddresses(data.addresses)
      } else {
        setAddresses([])
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch addresses')
      setAddresses([])
    } finally {
      setLoading(false)
    }
  }

  const addAddress = async (address: Address) => {
    try {
      setLoading(true)
      const res = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(address)
      })
      if (!res.ok) {
        throw new Error('Failed to add address')
      }
      const data = await res.json()
      if (data.status === 'success') {
        setAddresses(prev => [...prev, address])
        toast.success('Address added!')
        
        await getAddresses()
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to add address')
    } finally {
      setLoading(false)
    }
  }

  const removeAddress = async (id: string) => {
    try {
      setLoading(true)
      const res = await fetch(`/api/addresses/${id}`, {
        method: 'DELETE'
      })
      if (!res.ok) {
        throw new Error('Failed to delete address')
      }
      const data = await res.json()
      if (data.status === 'success') {
        setAddresses(prev => prev.filter(addr => addr.id !== id))
        toast.success('Address deleted!')
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete address')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getAddresses()
  }, [])

  return (
    <AddressContext.Provider value={{ addresses, loading, getAddresses, addAddress, removeAddress }}>
      {children}
    </AddressContext.Provider>
  )
}

export const useAddresses = () => {
  const context = useContext(AddressContext)
  if (!context) throw new Error('useAddresses must be used within AddressProvider')
  return context
}
