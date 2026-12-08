import { Link } from "react-router-dom"
import { FiArrowRight, FiLayers } from "react-icons/fi"
import Apiservice from "../../utilities/Apiservice"
import Catalog, { CatalogCard } from "./Catalog"

const loadCourses = () => Apiservice.AllUserCourse({})

export default function AllCourse() {
    return (
        <Catalog
            title="Courses"
            description="Choose a course to find books and study materials by semester."
            Icon={FiLayers}
            load={loadCourses}
            renderCard={(course) => (
                <CatalogCard key={course._id} title={course.name} description={course.description} image={course.image} cover="course" Icon={FiLayers}>
                    <Link className="vault-text-link" to={`/allsem/${course._id}`}>View semesters <FiArrowRight aria-hidden="true" /></Link>
                </CatalogCard>
            )}
        />
    )
}
