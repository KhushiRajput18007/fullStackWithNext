import Link from 'next/link'

const menuItems = [
  { id: 1, name: 'Pizza', price: 12.99 },
  { id: 2, name: 'Burger', price: 8.99 },
  { id: 3, name: 'Pasta', price: 10.99 }
]

export default function Menu() {
  return (
    <div>
      <h1>Menu</h1>
      {menuItems.map(item => (
        <div key={item.id}>
          <Link href={`/menu/${item.id}`}>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </Link>
        </div>
      ))}
    </div>
  )
}