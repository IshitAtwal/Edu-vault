import { Link } from "react-router-dom"
import { FiArrowRight } from "react-icons/fi"

export default function About() {
    return (
        <section className="vault-page">
            <div className="vault-container vault-info-layout">
                <div className="vault-page-heading"><h1>About EduVault</h1></div>
                <p>EduVault is a shared student library for course books, notes, and other study material. Browse by course and semester, or contribute resources that helped you learn.</p>
                <Link to="/allcourse" className="vault-button vault-button--primary">Browse courses <FiArrowRight aria-hidden="true" /></Link>
            </div>
        </section>
    )
}
