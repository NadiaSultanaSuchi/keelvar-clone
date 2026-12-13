import BadgeBanner from '@/components/BadgeBanner'
import BenefitCards from '@/components/BenefitCards'
import Hero from '@/components/Hero'
import KaiSection from '@/components/KaiSection'
import LogoStrip from '@/components/LogoStrip'
import NumbersSection from '@/components/NumbersSection'
import ProductCards from '@/components/ProductCards'
import StatCards from '@/components/StatCards'

export default function HomePage() {
    return (
        <>
            <BadgeBanner />
            <Hero />
            <LogoStrip />
            <StatCards />
            <KaiSection />
            <ProductCards />
            <NumbersSection />
            <BenefitCards />
        </>
    )
}