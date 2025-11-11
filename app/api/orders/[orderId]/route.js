let orders = [
  { id: 1, items: [{ id: 1, name: 'Pizza', price: 12.99 }], total: 12.99, status: 'pending' }
]

export async function GET(request, { params }) {
  const order = orders.find(o => o.id === parseInt(params.orderId))
  if (!order) return Response.json({ error: 'Order not found' }, { status: 404 })
  return Response.json(order)
}

export async function PATCH(request, { params }) {
  const body = await request.json()
  const orderIndex = orders.findIndex(o => o.id === parseInt(params.orderId))
  if (orderIndex === -1) return Response.json({ error: 'Order not found' }, { status: 404 })
  
  orders[orderIndex] = { ...orders[orderIndex], ...body }
  return Response.json(orders[orderIndex])
}