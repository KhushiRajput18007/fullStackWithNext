let orders = [
  { id: 1, items: [{ id: 1, name: 'Pizza', price: 12.99 }], total: 12.99, status: 'pending' }
]

export async function GET() {
  return Response.json(orders)
}

export async function POST(request) {
  const body = await request.json()
  const newOrder = {
    id: orders.length + 1,
    ...body,
    status: 'pending'
  }
  orders.push(newOrder)
  return Response.json(newOrder, { status: 201 })
}