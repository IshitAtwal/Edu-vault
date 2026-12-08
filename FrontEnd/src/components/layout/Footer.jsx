import { Link } from "react-router-dom"
import { Brand } from "./Header"

export default function Footer() {
    return (
        <footer className="vault-footer">
            <div className="vault-container">
                <div className="vault-footer-grid">
                    <div>
                        <Brand />
                        <p>A shared library for students.</p>
                    </div>
                    <nav aria-label="Explore the library">
                        <h2>Explore</h2>
                        <Link to="/allcourse">Courses</Link>
                        <Link to="/allbook">Books</Link>
                        <Link to="/allmaterial">Study materials</Link>
                    </nav>
                    <nav aria-label="Contribute to the library">
                        <h2>Contribute</h2>
                        <Link to="/addbook">Share a book</Link>
                        <Link to="/addmaterial">Share study material</Link>
                        <Link to="/addenquiry">Request a resource</Link>
                    </nav>
                    <nav aria-label="About EduVault">
                        <h2>About</h2>
                        <Link to="/about">About EduVault</Link>
                        <Link to="/feature">How it works</Link>
                        <Link to="/faq">FAQs</Link>
                    </nav>
                </div>
                <p className="vault-footer-copyright">© {new Date().getFullYear()} EduVault</p>
            </div>
        </footer>
    )
}
