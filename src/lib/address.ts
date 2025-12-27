export async function getAddresses(token: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const res = await fetch(`${baseUrl}/api/address`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  })

  return res.json()
}

export async function addAddress(token: string, body: any) {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/addresses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  })

  return res.json()
}

export async function removeAddress(token: string, id: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return res.json()
}
