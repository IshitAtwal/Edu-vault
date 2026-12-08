import { Link } from "react-router-dom"
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiBook, FiFileText, FiLayers, FiPlus } from "react-icons/fi"

const collections = [
    { to: "/allcourse", title: "Courses", detail: "Find reading and materials by course and semester.", icon: FiLayers, color: "lilac" },
    { to: "/allbook", title: "Books", detail: "Browse textbooks and recommended reading.", icon: FiBook, color: "peach" },
    { to: "/allmaterial", title: "Study materials", detail: "Explore shared notes, guides, and more.", icon: FiFileText, color: "sage" },
]

export default function Home() {
    return (
        <>
            <section className="vault-home-hero" aria-labelledby="home-heading">
                <div className="vault-container vault-hero-grid">
                    <div className="vault-hero-copy">
                        <p className="vault-eyebrow"><span aria-hidden="true" /> The student library</p>
                        <h1 id="home-heading">Study better,<br /><em>together.</em></h1>
                        <p className="vault-hero-description">
                            Find course books, swap notes, and share the resources that helped you learn.
                        </p>
                        <div className="vault-hero-actions">
                            <a href="#library" className="vault-button vault-button--primary">
                                Explore the library <FiArrowDown aria-hidden="true" />
                            </a>
                            <Link to="/addmaterial" className="vault-button vault-button--outline">
                                <FiPlus aria-hidden="true" /> Share a resource
                            </Link>
                        </div>
                    </div>
                    <figure className="vault-hero-photo">
                        <img
                            src="/assests/images/hero/study-together.webp"
                            alt="Three students comparing notes and open books at a library table"
                            width="1200"
                            height="1200"
                            fetchPriority="high"
                        />
                    </figure>
                </div>
            </section>

            <section id="library" className="vault-home-library" aria-labelledby="library-heading">
                <div className="vault-container">
                    <div className="vault-section-heading">
                        <h2 id="library-heading">Explore the library</h2>
                        <Link to="/allcourse" className="vault-text-link">Browse by course <FiArrowRight aria-hidden="true" /></Link>
                    </div>
                    <div className="vault-collections">
                        {collections.map((collection) => (
                            <Link key={collection.to} to={collection.to} className={`vault-collection vault-collection--${collection.color}`}>
                                <div className="vault-collection-top">
                                    <span className="vault-collection-icon"><collection.icon aria-hidden="true" /></span>
                                    <FiArrowUpRight className="vault-collection-arrow" aria-hidden="true" />
                                </div>
                                <h3>{collection.title}</h3>
                                <p>{collection.detail}</p>
                            </Link>
                        ))}
                    </div>

                    <div className="vault-request">
                        <div>
                            <h2>Looking for something specific?</h2>
                            <p>Request a book or study resource you’d like to see in the library.</p>
                        </div>
                        <Link to="/addenquiry" className="vault-button vault-button--outline">Request a resource <FiArrowRight aria-hidden="true" /></Link>
                    </div>
                </div>
            </section>
        </>
    )
}
