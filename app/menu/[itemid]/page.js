const menuItems = {
  1: { name: 'Pizza', price: 12.99, description: 'Delicious cheese pizza' },
  2: { name: 'Burger', price: 8.99, description: 'Juicy beef burger' },
  3: { name: 'Pasta', price: 10.99, description: 'Creamy alfredo pasta' }
}

export default function ItemDetail({ params }) {
  const item = menuItems[params.itemid]
  
  if (!item) return <div>Item not found</div>
  
  return (
    <div>
      <h1>{item.name}</h1>
      <p>{item.description}</p>
      <p>${item.price}</p>
      <button>Add to Cart</button>
    </div>
  )
}