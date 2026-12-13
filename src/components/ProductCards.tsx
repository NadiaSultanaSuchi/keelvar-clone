import Link from 'next/link'
import { products } from '@/lib/homeData'

export default function ProductCards() {
    return (
        <section className="px-10 pb-24 bg-linear-to-b from-[#cfcdfa] to-white">
            <div className="max-w-6xl mx-auto">
                <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="w-full h-28" fill="none">
                    <path d="M500 0 V120" stroke="#7c7cf5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    <path
                        d="M470 0 C470 70 166 40 166 120"
                        stroke="#7c7cf5"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                    />
                    <path
                        d="M530 0 C530 70 833 40 833 120"
                        stroke="#7c7cf5"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>

                <div className="grid gap-6 md:grid-cols-3">
                    {products.map((product) => (
                        <div
                            key={product.title}
                            className={`flex flex-col p-6 border rounded-2xl ${
                                product.dark
                                    ? 'bg-[#1b0f5c] text-white border-[#1b0f5c]'
                                    : 'bg-[#f5f5f7] text-indigo-950 border-indigo-100'
                            }`}
                        >
                            <img src={product.image} alt={product.title} className="object-cover w-full h-64 rounded-xl" />
                            <h3 className="mt-6 text-2xl font-bold">{product.title}</h3>
                            <p className="mt-3 opacity-80">{product.description}</p>
                            <Link href={product.href} className="mt-6 font-medium">
                                Read more →
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}