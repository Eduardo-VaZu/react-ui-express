import type { ReactNode } from 'react'

export default function ErrorMessage({ children }: { children: ReactNode }) {
    return (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md shadow-sm mt-10 mx-auto max-w-6xl">
            <span className="font-semibold text-xl">Error:</span> {children}
        </div>
    )
}
