import { customers } from '@/lib/homeData'

export default function LogoStrip() {
    const items = [...customers, ...customers]

    return (
        <section className="py-12 overflow-hidden bg-[#cfcdfa]">
            <div className="flex items-center w-max animate-marquee">
                {items.map((customer, index) => (
                    <img key={index} src={customer.image} alt={customer.name} className="w-auto h-12 mx-12" />
                ))}
            </div>
        </section>
    )
}