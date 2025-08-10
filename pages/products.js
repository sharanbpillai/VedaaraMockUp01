import SEO from '../components/SEO'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products(){
  return (
    <>
      <SEO title="Products" description="Export-ready organic moringa, turmeric, spice extracts and eco-living products from India." />
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">Products</h2>
        <p className="text-gray-600 mt-2">Browse our core export SKUs and get in touch for specs and pricing.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-8">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}
