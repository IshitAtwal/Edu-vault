import { Link } from "react-router-dom"

export default function Feature() {
    return (
        <section className="vault-page">
            <div className="vault-container vault-info-layout">
                <div className="vault-page-heading"><h1>Using EduVault</h1></div>
                <h2>Find course resources</h2>
                <p>Pick a <Link to="/allcourse">course and semester</Link> to see the books and study materials available for it.</p>
                <h2>Share with classmates</h2>
                <p><Link to="/addbook">Share a book</Link> or <Link to="/addmaterial">upload study material</Link> and select the matching course and semester.</p>
                <h2>Ask for what you need</h2>
                <p><Link to="/addenquiry">Request a resource</Link> if you can’t find it in the library.</p>
            </div>
        </section>
    )
}
