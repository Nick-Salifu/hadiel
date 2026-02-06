'use client'

import { FiGrid, FiUsers, FiGift, FiSettings } from 'react-icons/fi'

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-teal-700 text-white px-6 py-8 hidden md:block border-r-8 border-orange-400">
            
            <h1 className="text-2xl font-semibold mb-10">Hadiel</h1>

            <nav className="space-y-4 text-sm">
                <div className="flex items-center gap-3 opacity-80">
                    <FiGrid /> Dashboard
                </div>
                <div className="flex items-center gap-3 bg-orange-400 px-3 py-2 rounded-md">
                    <FiUsers /> Enrolment
                </div>
                <div className="flex items-center gap-3 opacity-80">
                    <FiGift /> Benefits
                </div>
                <div className="flex items-center gap-3 opacity-80">
                    <FiSettings /> Settings
                </div>
            </nav>
        </aside>
        
    )
}