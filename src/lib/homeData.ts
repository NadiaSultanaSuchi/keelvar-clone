export type Customer = {
    name: string
    image: string
}

export type Stat = {
    label: string
    value: string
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