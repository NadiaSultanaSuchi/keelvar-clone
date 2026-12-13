import { stats } from '@/lib/homeData'

export default function StatCards() {
    return (
        <section className="px-10 pt-4 pb-0 bg-[#cfcdfa]">
            <div className="grid max-w-6xl grid-cols-2 gap-5 mx-auto md:grid-cols-5">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col justify-between p-5 border border-white shadow-sm h-44 rounded-2xl bg-white/50 backdrop-blur"
                    >
                        <p className="text-sm text-indigo-950">{stat.label}</p>
                        <p className="text-4xl font-bold text-[#5a4fc7]">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="w-px h-16 mx-auto bg-[#5a4fc7]" />
            <div className="flex items-center justify-center w-16 h-16 mx-auto text-4xl font-bold text-white rounded-2xl bg-[#5a4fc7]">
                ›
            </div>
            <div className="w-px h-16 mx-auto bg-[#5a4fc7]" />
        </section>
    )
}