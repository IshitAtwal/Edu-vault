import { Link } from "react-router-dom"
import { FiArrowLeft } from "react-icons/fi"

export default function Error404() {
    return (
        <section className="vault-page">
            <div className="vault-container vault-info-layout">
                <div className="vault-page-heading"><h1>Page not found</h1></div>
                <p>The link may have changed. You can find the library from the homepage.</p>
                <Link to="/" className="vault-button vault-button--primary"><FiArrowLeft aria-hidden="true" /> Back to home</Link>
            </div>
        </section>
    )
}
