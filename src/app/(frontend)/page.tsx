import BadgeBanner from '@/components/BadgeBanner'
import Hero from '@/components/Hero'
import KaiSection from '@/components/KaiSection'
import LogoStrip from '@/components/LogoStrip'
import StatCards from '@/components/StatCards'

export default function HomePage() {
    return (
        <>
            <BadgeBanner />
            <Hero />
            <LogoStrip />
            <StatCards />
            <KaiSection />
        </>
    )
}