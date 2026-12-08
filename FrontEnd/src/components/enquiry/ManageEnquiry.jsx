import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import Switch from "react-switch";
import Swal from "sweetalert2";

export default function ManageEnquiry() {
    const[enquirydata,setenquirydata]=useState([])
    useEffect(()=>{
        fetchdata()
    },[])
    const fetchdata=()=>{
        Apiservice.ManageEnquiry()
        .then((res)=>{
            console.log(res);
            setenquirydata(res.data.enquirydata)
            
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
        Apiservice.ChangeEnquiryStatus(payload)
        .then((res)=>{
            console.log(res);
            fetchdata()
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    const deleteEnquiry=(id)=>{
        Swal.fire({
                  title: "Are you sure you want to delete this enquiry",
                  text: "You won't be able to revert this!",
                  icon: "warning",
                  showCancelButton: true,
                  confirmButtonColor: "#3085d6",
                  cancelButtonColor: "#d33",
                  confirmButtonText: "Yes delete"
                }).then((result) => {
                  if (result.isConfirmed) {
                      Apiservice.DeleteEnquiry({_id:id})
                      .then((res)=>{
                          console.log(res);  
                      })
                      .catch((err)=>{
                          console.log(err); 
                      })
                    Swal.fire({
                      title: "Deleted",
                      text: "Enquiry deleted successfully",
                      icon: "success"  
                    });
                    fetchdata()
                  }
                });
    }
    return (
        <>
            {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6 vault-management">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="contact-form-wrapper">
                                <h1>Manage requests</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Email</td>
                                            <td>Contact</td>
                                            <td>Subject</td>
                                            <td>Message</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                            <td>Delete</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            enquirydata.map((el,index)=>(
                                                <tr>
                                                    <td>{index+1}</td>
                                                    <td>{el.name}</td>
                                                    <td>{el.email}</td>
                                                    <td>{el.contact}</td>
                                                    <td>{el.subject}</td>
                                                    <td>{el.message}</td>
                                                    <td>{el.status?"True":"False"}</td>
                                                    <td><Switch
                                                            className="react-switch"
                                                            onChange={()=>{
                                                                changeStatus(el._id,el.status)
                                                            }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible"
                                                        /></td>
                                                        <td><button className="btn btn-danger" onClick={()=>{
                                                            deleteEnquiry(el._id)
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