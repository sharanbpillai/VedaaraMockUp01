import SEO from '../components/SEO'
export default function ExportCompliance(){
  return (
    <>
      <SEO title="Export & Compliance" description="APEDA, IEC, FSSAI and documentation support for global buyers." />
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Export & Compliance</h2>
          <p className="mt-4 text-gray-700">We handle end-to-end export documentation and compliance to simplify sourcing for global buyers.</p>
          <ul className="mt-4 text-sm text-gray-700 space-y-2">
            <li>IEC, FSSAI, Organic certifications</li>
            <li>APEDA registration & export documentation</li>
            <li>COA, Heavy metals & microbiology testing</li>
            <li>Private label, custom packaging, barcoding and shelf-ready formats</li>
            <li>Available Incoterms: EXW, FOB, CIF (discussed per order)</li>
          </ul>
        </div>
        <div className="bg-[#F7F7F5] p-6 rounded-lg">
          <h4 className="font-semibold">Logistics & Regions</h4>
          <p className="text-sm text-gray-700 mt-2">We ship globally with trusted freight and customs partners. Typical lead times vary by product and order volume — reach out for a tailored logistics plan.</p>

          <div className="mt-4">
            <p className="text-sm font-semibold">Sample Services</p>
            <p className="text-xs text-gray-600 mt-1">Sample availability for quality checks. Sample cost may apply; refundable on bulk order.</p>
          </div>
        </div>
      </section>
    </>
  )
}
