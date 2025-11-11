import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h1>Food Ordering</h1>
      <Link href="/menu">View Menu</Link>
    </div>
  )
}