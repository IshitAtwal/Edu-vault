import { Outlet } from "react-router-dom"
import Header from "../../layout/Header"
import Footer from "../../layout/Footer"
import RequireSession from "../../layout/RequireSession"

export default function AdminMaster() {
    return (
        <div className="vault-shell vault-admin">
            <a className="vault-skip-link" href="#main-content">Skip to content</a>
            <Header admin />
            <main id="main-content" tabIndex={-1}>
                <RequireSession title="Administration"><Outlet /></RequireSession>
            </main>
            <Footer />
        </div>
    )
}
