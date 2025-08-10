import SEO from '../components/SEO'
export default function Contact(){
  return (
    <>
      <SEO title="Contact" description="Get in touch with Vedaara Exports for samples, pricing and partnerships." />
      <section className="bg-[#F8FBF6] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Get in Touch</h3>
          <p className="mt-2 text-gray-700">For bulk inquiries, sample requests or partnership discussions, contact our export team.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6 items-start">
            <form action="/api/inquiry" method="POST" className="space-y-4 bg-white p-6 rounded shadow">
              <div>
                <label className="text-sm font-medium">Company Name</label>
                <input name="company" required className="w-full mt-2 p-3 border rounded" />
              </div>
              <div>
                <label className="text-sm font-medium">Country</label>
                <input name="country" required className="w-full mt-2 p-3 border rounded" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input name="email" type="email" required className="w-full mt-2 p-3 border rounded" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea name="message" rows={4} className="w-full mt-2 p-3 border rounded" />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="bg-vgreen text-white px-4 py-2 rounded">Send Inquiry</button>
                <a href="/catalog.pdf" className="px-4 py-2 border rounded">Download Catalog</a>
              </div>
            </form>

            <div className="space-y-4">
              <div className="bg-white p-6 rounded shadow">
                <p className="text-sm font-semibold">Export Email</p>
                <p className="text-sm text-gray-600 mt-1">export@vedaaraexports.com</p>

                <p className="text-sm font-semibold mt-4">WhatsApp</p>
                <p className="text-sm text-gray-600 mt-1">+91 98765 43210 (placeholder)</p>

                <p className="text-sm font-semibold mt-4">Office</p>
                <p className="text-sm text-gray-600 mt-1">Chennai, Tamil Nadu, India</p>
              </div>

              <div className="bg-white p-6 rounded shadow text-sm text-gray-700">
                <p className="font-semibold">Download</p>
                <ul className="mt-2 space-y-2">
                  <li><a href="/catalog.pdf" className="underline">Company Catalog (PDF)</a></li>
                  <li><a href="/company-profile.pdf" className="underline">Company Profile</a></li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
