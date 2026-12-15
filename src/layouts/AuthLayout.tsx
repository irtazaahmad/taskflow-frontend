
import type { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            TaskFlow
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your tasks efficiently.
          </p>
        </div>

        {children}
      </div>
    </div>
  )
}

export default AuthLayout
