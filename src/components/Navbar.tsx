import Link from 'next/link'
import { menus } from '@/lib/menus'

export default function Navbar() {
    return (
       <nav className="sticky top-4 z-50 flex items-center justify-between px-8 py-4 mx-5 my-4 bg-white shadow-sm rounded-2xl">
            <div className="flex items-center gap-8">
                <Link href="/">
                    <img src="/images/logo.svg" alt="Keelvar" className="w-auto h-8" />
                </Link>

                {menus.map((menu) => (
                    <div key={menu.title} className="relative group">
                        <button className="py-2 font-medium text-indigo-950">{menu.title} ▾</button>

                        <div className="absolute left-0 hidden w-56 p-3 bg-white shadow-lg top-full rounded-xl group-hover:block">
                            {menu.items.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="block px-3 py-2 rounded-lg hover:bg-indigo-50"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-6">
                <Link href="/support" className="font-medium text-indigo-950">
                    Support
                </Link>
                <Link href="/login" className="font-medium text-indigo-950">
                    Log in
                </Link>
                <Link href="/request-a-demo" className="px-5 py-2 text-white bg-[#5a4fc7] rounded-lg">
                    Request a demo
                </Link>
            </div>
        </nav>
    )
}