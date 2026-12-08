import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Apiservice from "../../utilities/Apiservice"

export default function UpdateCourse(){
    const[name,setname]=useState("")
    const[description,setdescription]=useState("")
    const[imageUrl,setimageUrl]=useState([])
    const[image,setimage]=useState(null)
    const nav=useNavigate()

    const {id}=useParams()
    useEffect(()=>{
        fetchdata()
    },[])
    const fetchdata=()=>{
        console.log(id);
        
        Apiservice.SingleCourse({_id:id})
        .then((res)=>{
            console.log(res);
            setname(res.data.data.name)
            setdescription(res.data.data.description)
            setimageUrl(res.data.data.image)
            // console.log(setimageUrl);
            
            
        })
        .catch((err)=>{
            console.log(err);
            
        }) 
    }

    const handleform=(e)=>{
        e.preventDefault()
        let formdata=new FormData()
        formdata.append("_id",id)
        formdata.append("name",name)
        formdata.append("description",description)
        formdata.append("image",image)
        Apiservice.UpdateCourse(formdata)
        .then((res)=>{
            console.log(res);
            nav("/admin/managecourse")
            
        })
        .catch((err)=>{
            console.log(err);
            
        })

    }
    
    return(
        <>
         {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <div className="contact-form-wrapper">
                                <h1>Update course</h1>
                                <form method="POST"
                                onSubmit={handleform}
                                >
                                    <div className="row justify-content-center">
                                        <div className="col-md-6 ">
                                            <img src={imageUrl} width={200}></img>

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
                                                    onChange={(e)=>{
                                                        setname(e.target.value)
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
                                                    onChange={(e)=>{
                                                        setdescription(e.target.description)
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
                                                    onChange={(e)=>{
                                                        setimage(e.target.files[0])
                                                    }}
                                                    

                                                />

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