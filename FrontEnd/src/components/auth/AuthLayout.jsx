import { Link } from "react-router-dom"

export default function AuthLayout({ title, description, switchText, switchTo, switchLabel, children }) {
    return (
        <section className="vault-page" aria-labelledby="auth-title">
            <div className="vault-auth-grid">
                <img className="vault-auth-art" src="/assests/images/hero/study-together.webp" alt="" width="1200" height="1200" />
                <div className="vault-auth-card">
                    <h1 id="auth-title">{title}</h1>
                    <p className="vault-auth-description">{description}</p>
                    {children}
                    <p className="vault-auth-switch">{switchText} <Link to={switchTo}>{switchLabel}</Link></p>
                </div>
            </div>
        </section>
    )
}
