import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { FiArrowRight } from "react-icons/fi"
import { toast } from "react-toastify"
import Apiservice from "../../utilities/Apiservice"
import AuthLayout from "./AuthLayout"

export default function Login() {
    const [pending, setPending] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const { state } = useLocation()

    async function submit(event) {
        event.preventDefault()
        const { email, password } = Object.fromEntries(new FormData(event.currentTarget))
        setPending(true)
        setError("")

        try {
            const { data } = await Apiservice.Login({ email, password })
            if (!data.success) {
                setError(typeof data.message === "string" ? data.message : "Check your email and password.")
                return
            }

            sessionStorage.setItem("token", data.token)
            sessionStorage.setItem("userType", data.userdata.userType)
            sessionStorage.setItem("isLogin", true)
            toast.success(data.message)
            navigate(Number(data.userdata.userType) === 2 ? state?.from || "/" : "/admin", { replace: true })
        } catch {
            setError("Couldn’t log in. Please try again.")
        } finally {
            setPending(false)
        }
    }

    return (
        <AuthLayout
            title="Welcome back."
            description="Log in to access your EduVault library."
            switchText="New to EduVault?"
            switchTo="/register"
            switchLabel="Create an account"
        >
            <form onSubmit={submit}>
                <label>Email <input name="email" type="email" autoComplete="username" required /></label>
                <label>Password <input name="password" type="password" autoComplete="current-password" required /></label>
                {error && <p className="vault-auth-error" role="alert">{error}</p>}
                <button type="submit" className="vault-button vault-button--primary" disabled={pending}>
                    {pending ? "Logging in…" : "Log in"} <FiArrowRight aria-hidden="true" />
                </button>
            </form>
        </AuthLayout>
    )
}
