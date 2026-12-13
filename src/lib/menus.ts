export type MenuItem = {
    label: string
    href: string
}

export type Menu = {
    title: string
    items: MenuItem[]
}

export const menus: Menu[] = [
    {
        title: 'Products',
        items: [
            { label: 'Product overview', href: '/product-overview' },
            { label: 'Kai', href: '/kai' },
            { label: 'Autonomous Sourcing', href: '/sourcing-automation' },
            { label: 'Sourcing Optimizer', href: '/sourcing-optimization-software' },
            { label: 'Rate Manager', href: '/rate-manager' },
        ],
    },
    {
        title: 'Solutions',
        items: [
            { label: 'Automotive', href: '/automotive-sourcing' },
            { label: 'Manufacturing', href: '/manufacturing-sourcing' },
            { label: 'Retail', href: '/retail-sourcing' },
            { label: 'Cost reduction', href: '/procurement-cost-reduction-strategies' },
        ],
    },
    {
        title: 'Resources',
        items: [
            { label: 'Blog', href: '/blog' },
            { label: 'Success stories', href: '/success-stories' },
            { label: 'Videos', href: '/videos' },
            { label: 'Webinars', href: '/webinars' },
        ],
    },
    {
        title: 'Company',
        items: [
            { label: 'About us', href: '/about-us' },
            { label: 'Careers', href: '/careers' },
            { label: 'Partnerships', href: '/partner-program' },
            { label: 'Newsroom', href: '/newsroom' },
        ],
    },
]