import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Apiservice from "../../utilities/Apiservice"

export default function UpdateSem() {
    const[name,setname]=useState("")
    const[description,setdescription]=useState("")
    const[imageurl,setimageurl]=useState("")
    const[image,setimage]=useState(null)
    const [semdata,setsemdata]=useState([])
    const[course,setcourse]=useState("")
    const{id}=useParams()
    console.log(id);
    useEffect(()=>{
        fetchdata()
    },[])
    
    const fetchdata=()=>{
        Apiservice.SingleSem({_id:id})
        .then((res)=>{
            console.log(res);
            setname(res.data.data.name)
            setdescription(res.data.data.description)
            setimageurl(res.data.data.image)
           
        })
        .catch((err)=>{
            console.log(err);
            
        })
        Apiservice.allCourses()
        .then((res)=>{
            console.log(res);
            setsemdata(res.data.data)
            setcourse(res.data.data.name)
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    const handleform=(e)=>{
        e.preventDefault()
        let payload={
            _id:id,
            name:name,
            description:description,
            courseId:course
        }
        Apiservice.UpdateSem(payload)
        .then((res)=>{
            console.log(res);
            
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
                                <h1>Update semester</h1>
                                <form method="POST"
                                    onSubmit={handleform}
                                >
                                    <div className="row justify-content-center">
                                        <div className="col-md-6 ">
                                          

                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name of Sem</label>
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
                                                <label htmlFor="number">Description of Sem</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="Description"
                                                    value={description}
                                                    onChange={(e) => {
                                                        setdescription(e.target.description)
                                                    }}


                                                />
                                            </div>
                                        </div>
                                          <div className="col-md-12">
                                            <div className="single-input">
                                                <label>Choose a Course</label>
                                               <select className="form-control" value={course}
                                               onChange={(e)=>{
                                                setcourse(e.target.value)
                                               }}>
                                                {
                                                    semdata.map((el)=>(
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