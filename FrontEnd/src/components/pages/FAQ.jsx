import { Link } from "react-router-dom"

const questions = [
    {
        question: "How do I find resources for my course?",
        answer: <>Open <Link to="/allcourse">Courses</Link>, choose a course, then select a semester to browse its books and study materials.</>,
    },
    {
        question: "Do I need an account to browse the library?",
        answer: "Yes. Sign in or create an account to view the library collections and share resources.",
    },
    {
        question: "How can I share a book or study material?",
        answer: <>Sign in, then use <Link to="/addbook">Share a book</Link> or <Link to="/addmaterial">Share study material</Link> to submit a resource.</>,
    },
    {
        question: "What if the resource I need is not listed?",
        answer: <>Send a <Link to="/addenquiry">resource request</Link> and tell us what you are looking for.</>,
    },
]

export default function FAQ() {
    return (
        <section className="vault-page" aria-labelledby="faq-heading">
            <div className="vault-container vault-info-layout">
                <div className="vault-page-heading">
                    <h1 id="faq-heading">Frequently asked questions</h1>
                    <p>Quick answers to help you get started with EduVault.</p>
                </div>
                {questions.map(({ question, answer }) => (
                    <section key={question} aria-labelledby={`faq-${question}`}>
                        <h2 id={`faq-${question}`}>{question}</h2>
                        <p>{answer}</p>
                    </section>
                ))}
                <p>Still need help? <Link to="/addenquiry">Request a resource</Link> and tell us what you need.</p>
            </div>
        </section>
    )
}
