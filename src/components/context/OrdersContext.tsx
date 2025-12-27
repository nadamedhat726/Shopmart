'use client'
import { createContext, useState, useContext, useEffect } from 'react'
import toast from 'react-hot-toast'

interface OrderItem {
  name: string
  qty: number
  price: number
}

interface Order {
  id: string
  date: string
  total: number
  status: 'pending' | 'shipped' | 'delivered'
  items: OrderItem[]
}

interface OrdersContextType {
  orders: Order[]
  loading: boolean
  getOrders: () => void
  addOrder: (order: Order) => void
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export const OrdersProvider = ({ children }: { children: React.ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)

  const getOrders = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/orders')
      if (!res.ok) {
        if (res.status === 401) {
          setOrders([])
          return
        }
        throw new Error('Failed to fetch orders')
      }
      const data = await res.json()
      
      if (Array.isArray(data)) {
        setOrders(data)
      } else if (data.success && data.data) {
        setOrders(data.data)
      } else {
        setOrders([])
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch orders')
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const addOrder = async (order: Order) => {
    try {
      setLoading(true)
      
      setOrders(prev => [...prev, order])
      toast.success('Order added!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to add order')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getOrders()
  }, [])

  return (
    <OrdersContext.Provider value={{ orders, loading, getOrders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  )
}

export const useOrders = () => {
  const context = useContext(OrdersContext)
  if (!context) throw new Error('useOrders must be used within OrdersProvider')
  return context
}
