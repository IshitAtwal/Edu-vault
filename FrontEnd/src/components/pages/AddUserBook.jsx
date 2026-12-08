import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function AddUserBook() {
    const [name, setname] = useState("")
    const [price, setprice] = useState("")
    const [description, setdescription] = useState("")
    const [type, settype] = useState("")
    const [image, setimage] = useState(null)
    const[bookFile,setBookFile]=useState(null)
    const [course, setcourse] = useState("")
    const [allcourse, setallcourse] = useState([])
    const [sem, setsem] = useState("")
    const [allsem, setallsem] = useState([])
    const nav=useNavigate()
    useEffect(() => {
        fetchdata()
    }, [])
    const fetchdata = () => {
        Apiservice.AllUserCourse()
            .then((res) => {
                console.log(res);
                setallcourse(res.data.data)

            })
            .catch((err) => {
                console.log(err);

            })
        Apiservice.AllUserSem()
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
        let formdata = new FormData()
        formdata.append("name", name)
        formdata.append("price", price)
        formdata.append("type", type)
        formdata.append("description", description)
        formdata.append("image", image)
        formdata.append("bookFile",bookFile)
        formdata.append("courseId", course)
        formdata.append("semId", sem)
        Apiservice.AddUserBook(formdata)
        .then((res)=>{
            console.log(res);
            toast.success(res.data.message)
            nav("/allbook")

            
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
                                <h1>Share a book</h1>
                                <form method="POST"
                                    onSubmit={handleform}
                                >
                                    <div className="row">
                                        <div className="col-md-12">

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name of Book</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    className="form-input"
                                                    placeholder="name of book"
                                                    value={name}
                                                    onChange={(e) => {
                                                        setname(e.target.value)
                                                    }}

                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Price of book</label>
                                                <input
                                                    type="number"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="Price of book"
                                                    value={price}
                                                    onChange={(e) => {
                                                        setprice(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Description of book</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="description of book"
                                                    value={description}
                                                    onChange={(e) => {
                                                        setdescription(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Type of book</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="type of book"
                                                    value={type}
                                                    onChange={(e) => {
                                                        settype(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Image of book</label>
                                                <input
                                                    type="file"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="type of book"
                                                    onChange={(e) => {
                                                        setimage(e.target.files[0])
                                                    }}
                                                />
                                            </div>
                                        </div>
                                         <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Book File</label>
                                                <input
                                                    type="file"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="type of book"
                                                    onChange={(e) => {
                                                        setBookFile(e.target.files[0])
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label>Choose Course</label>
                                                <select className="form-control" value={course} onChange={(e) => {
                                                    setcourse(e.target.value)
                                                }}>
                                                    <option>Choose course</option>
                                                    {
                                                        allcourse.map((el, index) => (
                                                            <option value={el._id}>{el.name}</option>
                                                        ))
                                                    }
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label>Choose Sem</label>
                                                <select className="form-control" value={sem} onChange={(e) => {
                                                    setsem(e.target.value)
                                                }} >
                                                    <option>Choose sem</option>
                                                    {
                                                        allsem.map((el, index) => (
                                                            <option value={el._id}>{el.name}</option>
                                                        ))
                                                    }
                                                </select>
                                            </div>
                                        </div>

                                        <div className="col-md-12">
                                            <div className="form-button">
                                                <button type="submit" className="main-btn btn-hover">
                                                    Share a book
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