import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"

export default function UpdateMaterial() {
    const { id } = useParams()
    const [title, settitle] = useState("")
    const [description, setdescription] = useState("")
    const [type, settype] = useState("")
    const [course, setcourse] = useState("")
    const [sem, setsem] = useState("")
    const [allcourse, setallcourse] = useState([])
    const [allsem, setallsem] = useState([])
    const [attachment, setattachment] = useState(null)
    const [attachmentUrl, setattachmentUrl] = useState("")
    const nav=useNavigate()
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
            Apiservice.SingleMaterial({_id:id})
            .then((res)=>{
                console.log(res);
                settitle(res.data.data.title)
                setdescription(res.data.data.description)
                settype(res.data.data.type)
                setattachmentUrl(res.data.data.attachment)
                setcourse(res.data.data.courseId)
                setsem(res.data.data.semId)
                
            })
            .catch((err)=>{
                console.log(err);
                
            })
    }
    const handleform = (e) => {
        e.preventDefault()
        let formdata=new FormData()
        formdata.append("title",title)
        formdata.append("description",description)
        formdata.append("type",type)
        formdata.append("courseId",course)
        formdata.append("semId",sem)
        formdata.append("attachment",attachment)
        formdata.append("_id",id)
        Apiservice.UpdateMaterial(formdata)
        .then((res)=>{
            console.log(res);
            toast.success(res.data.message)
            nav("/admin/managematerial")
            
            
        })
        .catch((err)=>{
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
                                <h1>Update study material</h1>
                                <form method="POST"
                                    onSubmit={handleform}
                                >
                                    <div className="row justify-content-center">
                                        <div className="col-md-6 ">
                                            <img src={attachmentUrl} width={200}></img>

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Title of Material</label>
                                                <input
                                                    type="text"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name"
                                                    value={title}
                                                    onChange={(e) => {
                                                        settitle(e.target.value)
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
                                                        setdescription(e.target.value)
                                                    }}


                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Type of Material</label>
                                                <select className="form-control" value={type}
                                                    onChange={(e) => {
                                                        settype(e.target.value)
                                                    }}>
                                                    <option>Choose type of material</option>
                                                    <option>Question Paper</option>
                                                    <option>Notes</option>
                                                    <option>Book</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Attachment of Material</label>
                                                <input
                                                    type="file"
                                                    id="email"
                                                    name="email"
                                                    className="form-input"
                                                    placeholder="Name"
                                                    onChange={(e) => {
                                                        setattachment(e.target.files[0])
                                                    }}



                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Choose Course</label>
                                                <select className="form-control" value={course}
                                                    onChange={(e) => {
                                                        setcourse(e.target.value)
                                                    }}>
                                                    <option>Choose Course</option>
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
                                                <label htmlFor="number">Choose Sem</label>
                                                <select className="form-control" value={sem}
                                                    onChange={(e) => {
                                                        setsem(e.target.value)
                                                    }}>
                                                    <option>Choose Sem</option>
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
                                                    Save changes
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