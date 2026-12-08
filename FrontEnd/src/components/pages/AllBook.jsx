import { useParams } from "react-router-dom"
import { FiArrowUpRight, FiBook } from "react-icons/fi"
import Apiservice from "../../utilities/Apiservice"
import Catalog, { CatalogCard } from "./Catalog"

const loadBooks = (semId) => Apiservice.AllUserBook(semId ? { semId } : {})

export default function AllBook() {
    const { SemId } = useParams()

    return (
        <Catalog
            title="Books"
            description="Browse textbooks and reading shared in the library."
            back={SemId ? "/allcourse" : undefined}
            Icon={FiBook}
            load={loadBooks}
            scope={SemId}
            renderCard={(book) => (
                <CatalogCard key={book._id} title={book.name} description={book.description} image={book.image} cover="book" Icon={FiBook}>
                    {book.bookFile && <a className="vault-text-link" href={book.bookFile} target="_blank" rel="noreferrer">Open book <FiArrowUpRight aria-hidden="true" /></a>}
                </CatalogCard>
            )}
        />
    )
}
