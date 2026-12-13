import Link from 'next/link'
import { numbers } from '@/lib/homeData'

export default function NumbersSection() {
    return (
        <section className="px-10 py-24 text-white bg-[#150a45]">
            <div className="grid max-w-6xl gap-10 mx-auto lg:grid-cols-[1fr_2fr]">
                <div>
                    <h2 className="text-5xl font-bold leading-tight">
                        The numbers behind <span className="text-[#7c7cf5]">better sourcing</span>
                    </h2>
                    <p className="mt-6 text-lg text-white/80">
                        Measured and averaged across +1000s events, and +150 procurement teams from the world’s largest
                        companies.
                    </p>
                    <Link href="/success-stories" className="inline-block px-6 py-3 mt-8 rounded-lg bg-[#5a4fc7]">
                        Read success stories
                    </Link>
                </div>

                <div className="flex gap-3 h-96">
                    {numbers.map((item) => (
                        <div key={item.label} className="flex flex-col flex-1 h-full">
                            <div className="flex items-end flex-1">
                                <div
                                    className="w-full pt-3 text-3xl text-center rounded-t-xl bg-linear-to-b from-[#3b2a9c] to-[#1b0f5c]"
                                    style={{ height: `${item.height}%` }}
                                >
                                    {item.value}
                                </div>
                            </div>
                            <p className="pt-3 text-sm text-center border-t border-white/30 text-white/70">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}