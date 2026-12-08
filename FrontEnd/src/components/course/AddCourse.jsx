import { useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function AddCourse() {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [image, setImage] = useState("")
    const nav = useNavigate()
    const handleform = (e) => {
        e.preventDefault()
        console.log("form sent successfully");
        const formdata = new FormData()
        formdata.append("name", name)
        formdata.append("description", description)
        formdata.append("image", image)
        Apiservice.AddCourse(formdata)
            .then((res) => {
                console.log(res);
                toast.success(res.data.message)
                nav("/admin/managecourse")

            })
            .catch((e) => { })

    }
    return (
        <>

            {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <div className="contact-form-wrapper">
                                <h1>Add a course</h1>
                                <form method="POST"
                                    onSubmit={handleform}
                                >
                                    <div className="row">
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name of Course</label>
                                                <input
                                                    type="text"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name"
                                                    value={name}
                                                    onChange={(e) => {
                                                        setName(e.target.value)
                                                    }}

                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Description of Course</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="Description"
                                                    value={description}
                                                    onChange={(e) => {
                                                        setDescription(e.target.value)
                                                    }}

                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Image of Course</label>
                                                <input
                                                    type="file"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name"
                                                    onChange={(e) => {
                                                        console.log(e);
                                                        setImage(e.target.files[0])

                                                    }}

                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-button">
                                                <button type="submit" className="main-btn btn-hover">
                                                    Add a course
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