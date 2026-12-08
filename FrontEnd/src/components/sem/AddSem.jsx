import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function AddSem() {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [course, setCourse] = useState("")
    const [allCourse, setallCourses] = useState([])
    const nav = useNavigate()
    const handleform = (e) => {
        e.preventDefault()

        console.log(course);
        let payload = {
            name: name,
            description: description,
            courseId: course
        }
        Apiservice.AddSem(payload)
            .then((res) => {
                console.log(res);
                toast.success(res.data.message)
                setName("")
                setDescription("")
                setCourse("")
                nav("/admin/managesem")

            })
            .catch((err) => {
                console.log(err);

            })

    }

    useEffect(() => {
        fatchCourses()

    }, [])

    const fatchCourses = () => {
        Apiservice.allCourses().then((res) => {
            console.log(res);
            setallCourses(res.data.data)


        }).catch(() => {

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
                                <h1>Add a semester</h1>
                                <form method="POST"
                                    onSubmit={handleform}
                                >
                                    <div className="row">
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name</label>
                                                <input
                                                    type="text"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name of sem"
                                                    value={name}
                                                    onChange={(e) => {
                                                        setName(e.target.value)
                                                    }}
                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Description of sem</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="description of sem"
                                                    value={description}
                                                    onChange={(e) => {
                                                        setDescription(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">

                                                <select value={course}
                                                    onChange={(e) => {
                                                        setCourse(e.target.value)
                                                    }} className="form-control" name="" id="">

                                                    <option value="">Choose a Course</option>

                                                    {
                                                        allCourse.map((el) => (
                                                            <option value={el._id}>{el.name}</option>
                                                        ))
                                                    }
                                                </select>


                                                {/* <label htmlFor="number">Course</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="description of sem"
                                                    value={course}
                                                    onChange={(e)=>{
                                                        setCourse(e.target.value)
                                                    }}  
                                                /> */}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-button">
                                                <button type="submit" className="main-btn btn-hover">
                                                    Add a semester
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