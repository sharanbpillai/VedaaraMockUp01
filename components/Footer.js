export default function Footer(){
  return (
    <footer className="bg-white border-t py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Vedaara Exports — Ethical, Organic & Sustainable Products from India</p>
        <div className="flex gap-4 text-sm">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </div>
    </footer>
  )
}
