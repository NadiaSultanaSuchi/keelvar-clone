import Link from 'next/link'

export default function Hero() {
    return (
        <section className="px-5 py-24 text-center bg-linear-to-b from-white to-[#cfcdfa]">
            <h1 className="text-7xl font-bold leading-tight">
                <span className="text-[#7c7cf5]">Agentic Sourcing</span>
                <br />
                <span className="text-[#1b0f5c]">fine-tuned for you.</span>
            </h1>
            <p className="max-w-4xl mx-auto mt-8 text-2xl text-indigo-950">
                Spend reduction your CFO can audit. Results your board can act on. Impact that starts on Day 1.
            </p>
            <div className="flex justify-center gap-4 mt-12">
                <Link
                    href="/product-overview"
                    className="px-7 py-4 text-lg font-medium border border-[#1b0f5c] rounded-xl text-[#1b0f5c]"
                >
                    Learn more
                </Link>
                <Link href="/request-a-demo" className="px-7 py-4 text-lg font-medium text-white rounded-xl bg-[#5a4fc7]">
                    Request a demo
                </Link>
            </div>
        </section>
    )
}