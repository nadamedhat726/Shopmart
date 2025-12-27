export async function getUserOrders(token: string) {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/orders/user/', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  })

  return res.json()
}

export async function createCashOrder(token: string) {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/orders/', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return res.json()
}
