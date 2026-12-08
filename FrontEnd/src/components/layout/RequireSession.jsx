import { FiLock } from "react-icons/fi"
import { Link, useLocation } from "react-router-dom"

export function SignInNotice({ children = "Log in to browse this collection" }) {
    const { pathname } = useLocation()

    return (
        <div className="vault-catalog-status">
            <FiLock aria-hidden="true" />
            <h2>{children}</h2>
            <Link className="vault-button vault-button--primary" to="/login" state={{ from: pathname }}>Log in</Link>
        </div>
    )
}

export default function RequireSession({ title, children }) {
    if (sessionStorage.getItem("isLogin") === "true" && sessionStorage.getItem("token")) return children

    return (
        <section className="vault-page" aria-labelledby="session-title">
            <div className="vault-container">
                <div className="vault-page-heading"><h1 id="session-title">{title}</h1></div>
                <SignInNotice>Log in to continue</SignInNotice>
            </div>
        </section>
    )
}
