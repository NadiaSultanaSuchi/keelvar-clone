import type { ReactNode } from 'react'
import { benefits } from '@/lib/homeData'

const visuals: Record<string, ReactNode> = {
    'cost-savings': (
        <svg viewBox="0 0 300 160" className="w-full h-48" fill="none">
            <path d="M10 150 C120 148 200 130 290 20" stroke="#5a4fc7" strokeWidth="3" />
            <circle cx="290" cy="20" r="6" fill="#5a4fc7" />
        </svg>
    ),
    'expert-help': (
        <div className="flex flex-wrap gap-2">
            {['Software knowledge', 'Supplier market dynamics', 'Category strategy', 'Negotiation expertise'].map(
                (chip) => (
                    <span key={chip} className="px-3 py-1 text-sm bg-white border border-indigo-100 rounded-lg">
                        {chip}
                    </span>
                ),
            )}
        </div>
    ),
    roi: (
        <div className="flex items-end h-40 gap-4">
            <div className="flex items-start justify-center w-24 h-full pt-2 text-white rounded-t-xl bg-[#5a4fc7]">
                100%
            </div>
            <span className="px-3 py-1 text-sm bg-white border border-indigo-100 rounded-lg">Paid off Day 1</span>
        </div>
    ),
    scale: (
        <div className="flex flex-col gap-2">
            {['Maersk', 'MSC', 'DSV'].map((supplier) => (
                <div
                    key={supplier}
                    className="flex justify-between px-3 py-2 text-sm bg-white border border-indigo-100 rounded-lg"
                >
                    <span>{supplier}</span>
                    <span className="text-green-600">✓</span>
                </div>
            ))}
        </div>
    ),
    simple: (
        <div className="flex flex-col gap-2">
            {['Create a new sourcing request', 'Create a sourcing optimizer event', 'Create a rate card'].map((action) => (
                <div key={action} className="px-3 py-2 text-sm bg-white border border-indigo-100 rounded-lg">
                    {action}
                </div>
            ))}
        </div>
    ),
}

export default function BenefitCards() {
    return (
        <section className="px-10 py-24 bg-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="max-w-md text-2xl text-indigo-950">
                    A single platform for procurement teams that need to do more with less, and prove it in numbers.
                </h2>

                <div className="grid gap-6 mt-12 lg:grid-cols-3">
                    {benefits.map((benefit) => (
                        <div
                            key={benefit.id}
                            className={`flex flex-col justify-between gap-6 p-6 border border-indigo-100 rounded-2xl bg-[#f3f3f6] ${
                                benefit.tall ? 'lg:row-span-2' : ''
                            }`}
                        >
                            <div>{visuals[benefit.id]}</div>
                            <div>
                                <h3 className="text-xl font-bold text-indigo-950">{benefit.title}</h3>
                                <p className="mt-2 text-indigo-950/70">{benefit.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}