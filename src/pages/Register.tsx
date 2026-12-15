import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import { register } from '../services/auth.services'


function Register() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    ) => {
    event.preventDefault()

    setLoading(true)
    setError('')
    setSuccess('')

    try {
        await register({
        name,
        email,
        password,
        })

        setSuccess('Account created successfully! Please log in.')
        setName('')
        setEmail('')
        setPassword('')
    } catch (err) {
        console.error('Registration failed:', err)
        setError('Registration failed. This email may already be registered.')
    } finally {
        setLoading(false)
    }
    }

    return (
    <AuthLayout>
        <h2 className="mb-6 text-center text-xl font-semibold text-slate-800">
        Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
        <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
            Full Name
            </label>
            <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            required
            minLength={2}
            maxLength={50}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
        </div>

        <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
            Email Address
            </label>
            <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
        </div>

        <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
            Password
            </label>
            <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            required
            minLength={8}
            maxLength={72}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
        </div>

        {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
            </p>
            )}

            {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
            </p>
        )}

        <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
            {loading ? 'Creating Account...' : 'Create Account'}
        </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Login
        </Link>
        </p>
    </AuthLayout>
    )
}

export default Register