import SEO from '../components/SEO'
import Link from 'next/link'
import Image from 'next/image'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home(){
  return (
    <>
      <SEO />
      <section className="bg-gradient-to-r from-[#F8FBF6] to-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase text-sm text-vgreen font-semibold">Rooted in Nature</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">Rooted in Nature, Crafted for the World</h2>
            <p className="mt-6 text-gray-700 max-w-xl">Vedaara Exports connects India’s natural bounty and artisanal expertise with global buyers. We supply certified organic moringa, turmeric, spice extracts, and eco-handicrafts with full export compliance and traceability.</p>
            <div className="mt-8 flex gap-4">
              <a href="/catalog.pdf" className="inline-flex items-center gap-2 bg-vgreen text-white px-5 py-3 rounded-md shadow">Download Catalog</a>
              <a href="/contact" className="inline-flex items-center gap-2 border border-vgreen text-vgreen px-5 py-3 rounded-md">Request a Sample</a>
            </div>
            <div className="mt-8 flex gap-4 items-center text-sm text-gray-600">
              <span className="flex items-center gap-2"><strong>Certifications:</strong> USDA Organic • India Organic • FSSAI • APEDA</span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <Image src="https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=1200&q=60" alt="Moringa & spices" width={1200} height={800} className="object-cover" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/90 p-4 rounded-xl shadow"> 
              <p className="text-sm text-gray-600">Export-ready packaging • Full COA • Private Label</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold">Flagship Products</h3>
            <p className="text-gray-600">Selected export-ready SKUs and details for buyers.</p>
          </div>
          <div className="hidden md:flex gap-3">
            <Link href="/products" className="text-sm underline">View All Products</Link>
            <Link href="/contact" className="bg-vgreen text-white px-4 py-2 rounded">Request a Sample</Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.slice(0,3).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}
