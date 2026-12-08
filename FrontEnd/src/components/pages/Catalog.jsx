import { createElement, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { FiArrowLeft, FiBookOpen } from "react-icons/fi"
import { SignInNotice } from "../layout/RequireSession"

function CatalogResults({ title, Icon, load, scope, renderCard }) {
    const [result, setResult] = useState({ status: "loading" })
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let active = true

        load(scope).then(({ data }) => {
            if (!active) return

            if (Array.isArray(data?.data)) {
                setResult({ status: "ready", items: data.data })
            } else if (data?.status === 403) {
                setResult({ status: "sign-in" })
            } else {
                setResult({ status: "error" })
            }
        }).catch(() => {
            if (active) setResult({ status: "error" })
        })

        return () => { active = false }
    }, [load, scope, attempt])

    if (result.status === "loading") {
        return <div className="vault-catalog-status" role="status">Loading {title.toLowerCase()}…</div>
    }

    if (result.status === "sign-in") return <SignInNotice />

    if (result.status === "error") {
        return (
            <div className="vault-catalog-status">
                <h2>Couldn’t load this collection</h2>
                <p>Please try again.</p>
                <button type="button" className="vault-button vault-button--outline" onClick={() => {
                    setResult({ status: "loading" })
                    setAttempt((value) => value + 1)
                }}>Try again</button>
            </div>
        )
    }

    if (!result.items.length) {
        return (
            <div className="vault-catalog-status">
                {createElement(Icon, { "aria-hidden": true })}
                <h2>No {title.toLowerCase()} yet</h2>
                <Link className="vault-text-link" to="/addenquiry">Request a resource</Link>
            </div>
        )
    }

    return <div className="vault-catalog-grid">{result.items.map(renderCard)}</div>
}

export function CatalogCard({ title, description, image, cover, type, Icon = FiBookOpen, children }) {
    return (
        <article className="vault-catalog-card">
            {cover && (
                <div className={`vault-catalog-cover vault-catalog-cover--${cover}`} aria-hidden="true">
                    {createElement(Icon)}
                    {image && <img src={image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />}
                </div>
            )}
            <div className="vault-catalog-body">
                {type && <p className="vault-catalog-type">{type}</p>}
                <h2>{title}</h2>
                {description && <p>{description}</p>}
                <div className="vault-catalog-actions">{children}</div>
            </div>
        </article>
    )
}

export default function Catalog({ title, description, back, Icon, load, scope, renderCard }) {
    const isSignedIn = sessionStorage.getItem("isLogin") === "true" && sessionStorage.getItem("token")

    return (
        <section className="vault-page" aria-labelledby="collection-title">
            <div className="vault-container">
                <div className="vault-page-heading">
                    {back && <Link to={back} className="vault-text-link"><FiArrowLeft aria-hidden="true" /> All courses</Link>}
                    <h1 id="collection-title">{title}</h1>
                    <p>{description}</p>
                </div>
                {isSignedIn
                    ? <CatalogResults key={scope ?? ""} title={title} Icon={Icon} load={load} scope={scope} renderCard={renderCard} />
                    : <SignInNotice />}
            </div>
        </section>
    )
}
