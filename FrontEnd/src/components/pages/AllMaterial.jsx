import { useParams } from "react-router-dom"
import { FiArrowRight, FiFileText } from "react-icons/fi"
import Apiservice from "../../utilities/Apiservice"
import Catalog, { CatalogCard } from "./Catalog"

const loadMaterials = (semId) => Apiservice.AllUserMaterial(semId ? { semId } : {})

export default function AllMaterial() {
    const { SemId } = useParams()

    return (
        <Catalog
            title="Study materials"
            description="Find shared notes, guides, and other resources for your courses."
            back={SemId ? "/allcourse" : undefined}
            Icon={FiFileText}
            load={loadMaterials}
            scope={SemId}
            renderCard={(material) => (
                <CatalogCard key={material._id} title={material.title} description={material.description} type={material.type} cover="material" Icon={FiFileText}>
                    {material.attachment && <a className="vault-text-link" href={material.attachment}>View material <FiArrowRight aria-hidden="true" /></a>}
                </CatalogCard>
            )}
        />
    )
}
