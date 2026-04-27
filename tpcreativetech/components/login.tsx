"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { login } from "@/services/auth.service"
import { toast } from "sonner"

type LoginProps = {
	onSuccess?: () => void
}

export default function Login({ onSuccess }: LoginProps) {
	const router = useRouter()
	const [username, setUsername] = useState("")
	const [password, setPassword] = useState("")
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setLoading(true)
		setError(null)

		try {
			await login({ username, password })

			toast.success("Đăng nhập thành công")
			onSuccess?.()
			router.replace("/admin")
		} catch (err) {
			const message = err instanceof Error ? err.message : null
			setError(message || "Unable to connect to the server. Please try again.")
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="relative min-h-screen w-full">
			<div className="absolute inset-0 hidden md:flex">
				<div className="w-[30%] bg-white" />
				<div className="w-[70%]" style={{ backgroundColor: "var(--primary)" }} />
			</div>

			<div className="relative flex min-h-screen items-center justify-center px-6 py-12">
				<div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:absolute md:left-[30%] md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
					<div className="mb-8">
						<h1 className="text-2xl font-semibold text-foreground">Admin Login</h1>
						<p className="mt-2 text-sm text-muted-foreground">
							Enter your credentials to access the dashboard.
						</p>
					</div>

					<form className="space-y-5" onSubmit={handleSubmit}>
						<div className="space-y-2">
							<label className="text-sm font-medium text-foreground" htmlFor="username">
								Username
							</label>
							<input
								id="username"
								name="username"
								type="text"
								autoComplete="username"
								className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none transition focus:border-primary"
								value={username}
								onChange={(event) => setUsername(event.target.value)}
								required
							/>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium text-foreground" htmlFor="password">
								Password
							</label>
							<input
								id="password"
								name="password"
								type="password"
								autoComplete="current-password"
								className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none transition focus:border-primary"
								value={password}
								onChange={(event) => setPassword(event.target.value)}
								required
							/>
						</div>

						{error && (
							<p className="text-sm text-destructive" role="alert">
								{error}
							</p>
						)}

						<button
							type="submit"
							className="h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-medium transition hover:opacity-90 disabled:opacity-60"
							disabled={loading}
						>
							{loading ? "Signing in..." : "Login"}
						</button>
					</form>
				</div>
			</div>
		</div>
	)
}
