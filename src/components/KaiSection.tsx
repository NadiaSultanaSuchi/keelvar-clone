import Link from 'next/link'
import { agents, chat } from '@/lib/homeData'

export default function KaiSection() {
    return (
        <section className="px-10 pb-28 bg-[#cfcdfa]">
            <div className="relative max-w-6xl mx-auto">
                <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                    {agents.map((agent) => (
                        <div
                            key={agent}
                            className="flex items-start justify-between p-5 border border-white h-36 rounded-2xl bg-white/40 text-indigo-950/40"
                        >
                            <p className="text-lg font-medium">{agent}</p>
                            <span>⊕</span>
                        </div>
                    ))}
                </div>

                <div className="absolute w-full max-w-xl p-6 -translate-x-1/2 -translate-y-1/2 shadow-2xl left-1/2 top-1/2 rounded-3xl bg-white/90 backdrop-blur">
                    <h2 className="text-3xl font-bold text-center text-indigo-950">
                        Kai your <span className="text-[#7c7cf5]">AI orchestrator</span> in Keelvar
                    </h2>
                    <div className="flex justify-center mt-4">
                        <Link href="/kai" className="px-5 py-2 text-white rounded-lg bg-[#5a4fc7]">
                            Learn more
                        </Link>
                    </div>

                    <div className="flex flex-col gap-3 p-4 mt-6 rounded-2xl bg-[#eceafd]">
                        {chat.map((message) => (
                            <p
                                key={message.text}
                                className={`max-w-[80%] px-4 py-3 rounded-lg bg-[#dcd9fa] text-indigo-950 ${
                                    message.from === 'user' ? 'self-end' : 'self-start'
                                }`}
                            >
                                {message.text}
                            </p>
                        ))}
                    </div>

                    <div className="flex items-center justify-between px-4 py-3 mt-4 bg-white border rounded-xl border-indigo-100">
                        <p className="text-indigo-950/70">Can you recommend a list of suppliers to reach out to?</p>
                        <span className="px-2 text-white rounded-md bg-[#5a4fc7]">→</span>
                    </div>
                </div>
            </div>
        </section>
    )
}