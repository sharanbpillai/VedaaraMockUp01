import Link from 'next/link'
export default function Header(){
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-vgreen flex items-center justify-center text-white font-bold">VE</div>
          <div>
            <div className="text-lg font-semibold">Vedaara Exports</div>
            <div className="text-xs text-gray-500">Ethical • Organic • Sustainable</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/export-compliance">Export & Compliance</Link>
          <Link href="/sustainability">Sustainability</Link>
          <Link href="/contact" className="text-white bg-vgreen px-4 py-2 rounded">Inquire Now</Link>
        </nav>

      </div>
    </header>
  )
}
