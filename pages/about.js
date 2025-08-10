import SEO from '../components/SEO'
export default function About(){
  return (
    <>
      <SEO title="About" description="Vedaara Exports — mission, sourcing philosophy and traceability." />
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">About Vedaara</h2>
        <p className="mt-4 text-gray-700">Vedaara Exports is a purpose-driven export brand that connects India’s rich natural resources and artisanal heritage with global buyers. We focus on certified organic ingredients, sustainable products and traceable supply chains. Our network includes smallholder farmers, women-led cooperatives and skilled artisans who follow ethical practices.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Our Mission</h4>
            <p className="text-sm text-gray-600 mt-2">To build transparent, ethical supply chains that deliver premium quality products while supporting rural livelihoods.</p>
          </div>
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Sourcing Philosophy</h4>
            <p className="text-sm text-gray-600 mt-2">Traceability, fair pricing, regenerative agriculture and community-first sourcing are core to our relationships with producers.</p>
          </div>
          <div className="p-5 border rounded">
            <h4 className="font-semibold">Quality Assurance</h4>
            <p className="text-sm text-gray-600 mt-2">We provide COA, third-party lab tests, and batch traceability for bulk shipments. Private labeling and tailored packaging are supported.</p>
          </div>
        </div>
      </section>
    </>
  )
}
