import Image from 'next/image'
export default function ProductCard({ product }){
  return (
    <article className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <div className="w-full h-44 relative">
        <Image src={product.image} alt={product.title} fill style={{objectFit:'cover'}} />
      </div>
      <div className="p-5">
        <p className="text-xs text-vgreen font-semibold">{product.category}</p>
        <h4 className="mt-2 font-semibold text-lg">{product.title}</h4>
        <p className="mt-2 text-gray-600 text-sm">{product.blurb}</p>
        <ul className="mt-3 text-sm text-gray-700 space-y-1">
          {product.features.map((f,i) => <li key={i} className="flex items-start gap-2"><span className="text-vgreen">•</span>{f}</li>)}
        </ul>
        <div className="mt-4 text-sm text-gray-600">
          <p><strong>Packaging:</strong> {product.packaging}</p>
          <p><strong>MOQ:</strong> {product.moq}</p>
        </div>
        <div className="mt-4 flex gap-2">
          <a href="/contact" className="text-sm px-3 py-2 border border-vgreen rounded">Inquire</a>
          <a href="/catalog.pdf" className="text-sm px-3 py-2 bg-kraft rounded text-white">Download Spec</a>
        </div>
      </div>
    </article>
  )
}
