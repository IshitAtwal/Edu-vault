import { useEffect, useState } from "react"
import Apiservice from "../../../utilities/Apiservice"
import Switch from "react-switch";

export default function ManageUser(){
    const[userdata,setuserdata]=useState([])
    useEffect(()=>{
        fetchdata()
    },[])
    const fetchdata=()=>{
        Apiservice.AllUser()
        .then((res)=>{
            console.log(res);
            setuserdata(res.data.userdata)
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    const changeStatus=(id,status)=>{
        let payload={
            _id:id,
            status:!status
        }
        Apiservice.changeUserStatus(payload)
        .then((res)=>{
            console.log(res);
            fetchdata()
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    return(
        <>
          {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6 vault-management">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="contact-form-wrapper">
                                <h1>Manage users</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Email</td>
                                            <td>Contact</td>
                                            <td>Address</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            userdata.map((el,index)=>(
                                                <tr>
                                                    <td>{index+1}</td>
                                                    <td>{el.name}</td>
                                                    <td>{el.email}</td>
                                                    <td>{el.contact}</td>
                                                    <td>{el.address}</td>
                                                    <td>{el.status?"True":"False"}</td>
                                                    <td><Switch
                                                            className="react-switch"
                                                            onChange={()=>{
                                                                changeStatus(el._id,el.status)
                                                            }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible"
                                                        /></td>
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