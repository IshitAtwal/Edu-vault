import { Link, useParams } from "react-router-dom"
import { FiArrowRight, FiLayers } from "react-icons/fi"
import Apiservice from "../../utilities/Apiservice"
import Catalog, { CatalogCard } from "./Catalog"

const loadSemesters = (courseId) => Apiservice.AllUserSem({ courseId })

export default function AllSem() {
    const { courseID } = useParams()

    return (
        <Catalog
            title="Semesters"
            description="Choose a semester to see its books and study materials."
            back="/allcourse"
            Icon={FiLayers}
            load={loadSemesters}
            scope={courseID}
            renderCard={(semester) => (
                <CatalogCard key={semester._id} title={semester.name} description={semester.description}>
                    <Link className="vault-text-link" to={`/allbook/${semester._id}`}>Books <FiArrowRight aria-hidden="true" /></Link>
                    <Link className="vault-text-link" to={`/allmaterial/${semester._id}`}>Study materials <FiArrowRight aria-hidden="true" /></Link>
                </CatalogCard>
            )}
        />
    )
}
