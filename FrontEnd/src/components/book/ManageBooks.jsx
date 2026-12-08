import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import Switch from "react-switch";

export default function ManageBooks() {
    const [bookdata, setbookdata] = useState([])

    const changestatus=(id,status)=>{
        let payload={
            _id:id,
            status:status
        }
        Apiservice.ChangeBookStatus(payload)
        .then((res)=>{
            console.log(res);
            fetchdata()
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }

    useEffect(()=>{
        fetchdata()
    },[])

    const fetchdata=()=>{
        Apiservice.AllBook()
        .then((res)=>{
            console.log(res);
            setbookdata(res.data.data)
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }

    const deletebook=(id)=>{
        Apiservice.DeleteBook({_id:id})
        .then((res)=>{
            console.log(res);
            fetchdata()
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }

    return (
        <>
            {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6 vault-management">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="contact-form-wrapper">
                                <h1>Manage books</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Description</td>
                                            <td>Type</td>
                                            <td>Price</td>
                                            <td>Image</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                            <td>Delete</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            bookdata.map((el,index)=>(
                                                <tr>
                                                    <td>{index+1}</td>
                                                    <td>{el.name}</td>
                                                    <td>{el.description}</td>
                                                    <td>{el.type}</td>
                                                    <td>{el.price}</td>
                                                    <td><img width={100} src={el.image}></img></td>
                                                    <td>{el.status?"true":"false"}</td>
                                                    <td>{
                                                         <Switch
                                                            className="react-switch"
                                                           onChange={()=>{
                                                            changestatus(el._id,el.status)
                                                           }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible"
                                                        />}</td>
                                                        <td><button className="btn btn-danger" onClick={()=>{
                                                            deletebook(el._id)
                                                        }}>Delete</button></td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ========================= contact style-6 end ========================= */}
        </>
    )

}