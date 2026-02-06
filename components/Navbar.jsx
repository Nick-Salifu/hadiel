'use client'

import { FiBell, FiChevronDown } from 'react-icons/fi'

export default function Navbar() {
return (
    <header className="flex justify-between items-center bg-white px-6 py-4 shadow-sm">
        <p className="text-sm text-teal-500 font-medium">Admin {" "} &gt; {" "}
            <span className="text-teal-700 font-bold">
                Enrolment
            </span>
        </p>

        <div className="flex items-center gap-4">
            <FiBell className="text-gray-500" />
            <div className="flex items-center gap-2 text-sm">
                <div className="flex flex-col item-center">
                    <p className="font-semibold text-gray-700">Workforce</p>
                    <p className="text-xs text-gray-300">Admin</p>
                </div>
                <div className="bg-gray-300 p-1 rounded-full flex flex-col items-center">
                    <FiChevronDown className="text-black" />
                </div>
            </div>
        </div>
    </header>
    )
    }