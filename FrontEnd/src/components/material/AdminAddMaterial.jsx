import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function AdminAddMaterial() {
    const [name, setname] = useState("")
    const [description, setdescription] = useState("")
    const [type, settype] = useState("")
    const [attachment, setattachment] = useState(null)
    const [course, setcourse] = useState("")
    const [sem, setsem] = useState("")
    const [allcourse, setallcourse] = useState([])
    const [allsem, setallsem] = useState([])
    const nav = useNavigate()

    useEffect(() => {
        fetchdata()
    }, [])
    const fetchdata = () => {
        Apiservice.allCourses()
            .then((res) => {
                console.log(res);
                setallcourse(res.data.data)

            })
            .catch((err) => {
                console.log(err);

            })
        Apiservice.AllSem()
            .then((res) => {
                console.log(res);
                setallsem(res.data.data)

            })
            .catch((err) => {
                console.log(err);

            })
    }
    const handleform = (e) => {
        e.preventDefault()
        const formdata = new FormData()
        formdata.append("title", name)
        formdata.append("description", description)
        formdata.append("attachment", attachment)
        formdata.append("type", type)
        formdata.append("courseId", course)
        formdata.append("semId", sem)
        Apiservice.AddAdminMaterial(formdata)
            .then((res) => {
                console.log(res);
                toast.success(res.data.message)
                nav("/admin/managematerial")


            })
            .catch((err) => {
                console.log(err);

            })

    }
    return (
        <>
            {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <div className="contact-form-wrapper">
                                <h1>Add study material</h1>
                                <form method="POST"
                                    onSubmit={handleform}

                                >
                                    <div className="row">
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name of Material</label>
                                                <input
                                                    type="text"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name"
                                                    value={name}
                                                    onChange={(e) => {
                                                        setname(e.target.value)
                                                    }}


                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Description of Material</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="Description"
                                                    value={description}
                                                    onChange={(e) => {
                                                        setdescription(e.target.value)
                                                    }}


                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Type of Material</label>
                                                <select className="form-control" value={type} onChange={(e) => {
                                                    settype(e.target.value)
                                                }}>
                                                    <option>Select the type of Material</option>
                                                    <option>Question Paper</option>
                                                    <option>Book</option>
                                                    <option>Notes</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Attachment</label>
                                                <input
                                                    type="file"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    onChange={(e) => {
                                                        setattachment(e.target.files[0])
                                                    }}

                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Choose Course</label>
                                                <select className="form-control" value={course} onChange={(e) => {
                                                    setcourse(e.target.value)
                                                }}>
                                                    <option> Choose Course</option>
                                                    {
                                                        allcourse.map((el) => (
                                                            <option value={el._id}>{el.name}</option>
                                                        ))
                                                    }
                                                </select>

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Choose Sem</label>
                                                <select className="form-control" value={sem} onChange={(e) => {
                                                    setsem(e.target.value)
                                                }}>
                                                    <option> Choose Sem</option>
                                                    {
                                                        allsem.map((el) => (
                                                            <option value={el._id}>{el.name}</option>
                                                        ))
                                                    }
                                                </select>

                                            </div>
                                        </div>

                                        <div className="col-md-12">
                                            <div className="form-button">
                                                <button type="submit" className="main-btn btn-hover">
                                                    Add study material
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ========================= contact style-6 end ========================= */}
        </>
    )
}