import { useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import { FiBookOpen, FiChevronDown, FiLogOut, FiMenu, FiX } from "react-icons/fi"
import Swal from "sweetalert2"

const libraryLinks = [
    ["/", "Home"],
    ["/allcourse", "Courses"],
    ["/allbook", "Books"],
    ["/allmaterial", "Study materials"],
]

const contributionLinks = [
    ["/addbook", "Share a book"],
    ["/addmaterial", "Share study material"],
    ["/addenquiry", "Request a resource"],
]

const adminGroups = [
    ["Courses", [["/admin/addcourse", "Add course"], ["/admin/managecourse", "Manage courses"]]],
    ["Semesters", [["/admin/addsem", "Add semester"], ["/admin/managesem", "Manage semesters"]]],
    ["Books", [["/admin/addbook", "Add book"], ["/admin/managebook", "Manage books"]]],
    ["Materials", [["/admin/addmaterial", "Add material"], ["/admin/managematerial", "Manage materials"]]],
]

export function Brand({ to = "/" }) {
    return (
        <Link className="vault-brand" to={to}>
            <span className="vault-brand-mark"><FiBookOpen aria-hidden="true" /></span>
            <span>EduVault<span className="vault-brand-period">.</span></span>
        </Link>
    )
}

function NavigationGroup({ label, links, onNavigate }) {
    const { pathname } = useLocation()
    const active = links.some(([to]) => to === pathname)

    return (
        <details
            className={active ? "vault-nav-group is-active" : "vault-nav-group"}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    event.currentTarget.open = false
                }
            }}
            onKeyDown={(event) => {
                if (event.key === "Escape" && event.currentTarget.open) {
                    event.stopPropagation()
                    event.currentTarget.open = false
                    event.currentTarget.querySelector("summary").focus()
                }
            }}
        >
            <summary>{label}<FiChevronDown aria-hidden="true" /></summary>
            <div className="vault-nav-dropdown">
                {links.map(([to, text]) => (
                    <NavLink key={to} to={to} onClick={onNavigate}>{text}</NavLink>
                ))}
            </div>
        </details>
    )
}

function Navigation({ admin }) {
    const [expanded, setExpanded] = useState(false)
    const navigate = useNavigate()
    const isSignedIn = sessionStorage.getItem("isLogin") === "true"

    async function logout() {
        const result = await Swal.fire({
            title: "Sign out of EduVault?",
            showCancelButton: true,
            confirmButtonText: "Sign out",
            confirmButtonColor: "#3b2138",
        })

        if (result.isConfirmed) {
            sessionStorage.clear()
            setExpanded(false)
            navigate("/")
        }
    }

    function closeNavigation(event) {
        const group = event.currentTarget.closest("details")
        if (group) group.open = false
        setExpanded(false)
    }

    return (
        <div className="vault-container vault-header-inner">
            <Brand to={admin ? "/admin" : "/"} />
            <button
                type="button"
                className="vault-menu-toggle"
                aria-label={expanded ? "Close navigation" : "Open navigation"}
                aria-expanded={expanded}
                aria-controls="vault-navigation"
                onClick={() => setExpanded((value) => !value)}
            >
                {expanded ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>

            <nav className={expanded ? "vault-nav is-open" : "vault-nav"} id="vault-navigation" aria-label="Main navigation">
                <div className="vault-nav-links">
                    {admin ? (
                        <>
                            <NavLink end to="/admin" onClick={closeNavigation}>Overview</NavLink>
                            {adminGroups.map(([label, links]) => (
                                <NavigationGroup key={label} label={label} links={links} onNavigate={closeNavigation} />
                            ))}
                            <NavLink to="/admin/manageuser" onClick={closeNavigation}>Users</NavLink>
                            <NavLink to="/admin/manageenquiry" onClick={closeNavigation}>Requests</NavLink>
                        </>
                    ) : (
                        <>
                            {libraryLinks.map(([to, label]) => (
                                <NavLink end={to === "/"} key={to} to={to} onClick={closeNavigation}>{label}</NavLink>
                            ))}
                            <NavigationGroup label="Contribute" links={contributionLinks} onNavigate={closeNavigation} />
                        </>
                    )}
                </div>
                {isSignedIn ? (
                    <button type="button" className="vault-button vault-button--outline vault-header-action" onClick={logout}>
                        Sign out <FiLogOut aria-hidden="true" />
                    </button>
                ) : (
                    <Link className="vault-button vault-button--outline vault-header-action" to="/login" onClick={closeNavigation}>Log in</Link>
                )}
            </nav>
        </div>
    )
}

export default function Header({ admin = false }) {
    const { pathname } = useLocation()

    return (
        <header className="vault-header" onKeyDown={(event) => {
            if (event.key === "Escape") {
                const toggle = event.currentTarget.querySelector("[aria-expanded='true']")
                if (toggle && toggle.getClientRects().length) {
                    toggle.click()
                    toggle.focus()
                }
            }
        }}>
            <Navigation key={pathname} admin={admin} />
        </header>
    )
}
