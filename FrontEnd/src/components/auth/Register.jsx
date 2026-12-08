import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FiArrowRight } from "react-icons/fi"
import { toast } from "react-toastify"
import Apiservice from "../../utilities/Apiservice"
import AuthLayout from "./AuthLayout"

export default function Register() {
    const [pending, setPending] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    async function submit(event) {
        event.preventDefault()
        const payload = Object.fromEntries(new FormData(event.currentTarget))
        setError("")
        setPending(true)

        try {
            const { data } = await Apiservice.RegisterUser(payload)
            if (!data.success) {
                setError(typeof data.message === "string" ? data.message : "Check your account details.")
                return
            }

            toast.success(data.message)
            navigate("/login")
        } catch {
            setError("Couldn’t create your account. Please try again.")
        } finally {
            setPending(false)
        }
    }

    return (
        <AuthLayout
            title="Create an account."
            description="Join the library to find and share study resources."
            switchText="Already have an account?"
            switchTo="/login"
            switchLabel="Log in"
        >
            <form onSubmit={submit}>
                <label>Full name <input name="name" autoComplete="name" required /></label>
                <label>Email <input name="email" type="email" autoComplete="email" required /></label>
                <label>Password <input name="password" type="password" autoComplete="new-password" required /></label>
                <label>Phone number <input name="contact" type="tel" autoComplete="tel" required /></label>
                <label>Address <input name="address" autoComplete="street-address" required /></label>
                {error && <p className="vault-auth-error" role="alert">{error}</p>}
                <button type="submit" className="vault-button vault-button--primary" disabled={pending}>
                    {pending ? "Creating account…" : "Create account"} <FiArrowRight aria-hidden="true" />
                </button>
            </form>
        </AuthLayout>
    )
}
