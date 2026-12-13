import Link from 'next/link'
import { bannerImage } from '@/lib/homeData'

export default function BadgeBanner() {
    return (
        <Link href="/badges" className="block">
            <img src={bannerImage} alt="12 G2 badges Winter 2027" className="w-full h-auto" />
        </Link>
    )
}