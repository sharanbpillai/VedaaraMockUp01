import SEO from '../components/SEO'
export default function Sustainability(){
  return (
    <>
      <SEO title="Sustainability" description="Our sourcing, eco-packaging and community impact programs." />
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">Why Vedaara</h2>
        <p className="mt-3 text-gray-700">We partner with certified suppliers and community cooperatives to deliver premium products with measurable social and environmental impact.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Eco Packaging</h4>
            <p className="text-sm text-gray-600 mt-2">Kraft, compostable & minimal plastic options. Reduced packaging waste and recyclable shipments.</p>
          </div>
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Community Impact</h4>
            <p className="text-sm text-gray-600 mt-2">Supporting rural livelihoods through fair trade, women-led groups, and direct procurement.</p>
          </div>
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Traceability</h4>
            <p className="text-sm text-gray-600 mt-2">Batch-level traceability, COAs and supplier audits on request.</p>
          </div>
        </div>
      </section>
    </>
  )
}
