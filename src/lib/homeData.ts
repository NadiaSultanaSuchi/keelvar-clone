export type Customer = {
    name: string
    image: string
}

export type Stat = {
    label: string
    value: string
}
export type NumberStat = {
    value: string
    label: string
    height: number
}

export type Benefit = {
    id: string
    title: string
    description: string
    tall: boolean
}
export type Product = {
    title: string
    description: string
    image: string
    href: string
    dark: boolean
}

export type ChatMessage = {
    from: 'ai' | 'user'
    text: string
}

export const bannerImage = '/images/badges/badges.png'
export const lowerBadgesImage = '/images/badges/lowerBadges.png'

export const customers: Customer[] = [
    { name: 'Maersk', image: '/images/customers/maersk.svg' },
    { name: 'Henkel', image: '/images/customers/henkel.svg' },
    { name: 'Solvay', image: '/images/customers/solvay.svg' },
    { name: 'Associated British Foods', image: '/images/customers/associated-british-foods.png' },
    { name: 'Stanley Black & Decker', image: '/images/customers/stanley-black-decker.png' },
    { name: 'Mars', image: '/images/customers/mars.png' },
    { name: 'Coca-Cola', image: '/images/customers/coca-cola.svg' },
    { name: 'Siemens', image: '/images/customers/siemens.svg' },
    { name: 'Samsung', image: '/images/customers/samsung.png' },
]

export const stats: Stat[] = [
    { label: 'Sourcing events on Keelvar run autonomously', value: '+85%' },
    { label: 'Average first-year ROI for customers', value: '200x' },
    { label: 'Cycle time reductions realised', value: '+80%' },
    { label: 'Average incremental savings', value: '6%' },
    { label: '100% ROI from', value: 'Day 1' },
]

export const chat: ChatMessage[] = [
    { from: 'ai', text: 'What do you want to source?' },
    { from: 'user', text: 'I want to source maintenance for 50 Vehicles across 10 factories in Europe.' },
    { from: 'ai', text: 'I recommend the Vehicle Maintenance Agent' },
]

export const agents: string[] = [
    'Vehicle maintenance agent',
    'Spot quote agent',
    'Scenario agent',
    'Optimal duration agent',
    'Tender agent',
    'Rate benchmark agent',
    'Bid analysis agent',
    'Award agent',
    'Supplier agent',
    'Savings agent',
    'Contract agent',
    'Risk agent',
]
export const products: Product[] = [
    {
        title: 'Autonomous Sourcing',
        description: 'Automate sourcing events end-to-end, from intake to award, for any spend type.',
        image: '/images/products/autonomous-sourcing.png',
        href: '/sourcing-automation',
        dark: false,
    },
    {
        title: 'Sourcing Optimizer',
        description:
            'Run complex RFx and e-auctions with scenario analysis across every variable that matters, all at once.',
        image: '/images/products/sourcing-optimizer.png',
        href: '/sourcing-optimization-software',
        dark: true,
    },
    {
        title: 'Rate Manager',
        description:
            'Centralize rates and automatically trigger sourcing events when rates expire or drift from benchmarks.',
        image: '/images/products/rate-manager.png',
        href: '/rate-manager',
        dark: false,
    },
]

export const numbers: NumberStat[] = [
    { value: '6%', label: 'Incremental cost savings', height: 22 },
    { value: '20%', label: 'Increase in supplier engagement', height: 38 },
    { value: '60%', label: 'Increase in FTE efficiency', height: 56 },
    { value: '70%', label: 'Decrease in manual workload', height: 72 },
    { value: '200x', label: 'ROI in Year 1', height: 100 },
]

export const benefits: Benefit[] = [
    {
        id: 'cost-savings',
        title: 'Cost savings that compound',
        description:
            'Optimization that factors in every variable, price, risk and sustainability, surfaces award decisions your team wouldn’t find manually. Customers see 3-25% incremental savings per event.',
        tall: true,
    },
    {
        id: 'expert-help',
        title: 'Expert help from day one',
        description:
            'Through your first event and beyond. Our team knows procurement, not just the software.',
        tall: false,
    },
    {
        id: 'roi',
        title: '100% ROI from day one',
        description:
            'Most customers see a full return on investment after their first sourcing event. Deployment takes days, not months, and your team doesn’t need technical training to get started.',
        tall: false,
    },
    {
        id: 'scale',
        title: 'Sourcing at any scale, without adding headcount',
        description:
            'Automate high-volume, routine events end-to-end while your team focuses on the decisions that need human judgment. 85% of sourcing activity in Keelvar is now automated.',
        tall: false,
    },
    {
        id: 'simple',
        title: 'Simple enough for anyone to use',
        description: 'Powerful enough for the most complex events.',
        tall: false,
    },
]