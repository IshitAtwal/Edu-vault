import { useEffect, useState } from "react";
import Apiservice from "../../utilities/Apiservice"
import Switch from "react-switch";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export default function ManageMaterial() {
    const[material,setmaterial]=useState([])
    useEffect(()=>{
        fetchdata()
    },[])
    const fetchdata=()=>{
        Apiservice.AllMaterial()
        .then((res)=>{
            console.log(res);
            setmaterial(res.data.data)
            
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
        Apiservice.changeMaterialStatus(payload)
        .then((res)=>{
            console.log(res);
            fetchdata()
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
    const deleteMaterial=(id)=>{
          Swal.fire({
          title: "Are you sure you want to delete this material",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes delete"
        }).then((result) => {
          if (result.isConfirmed) {
              Apiservice.DeleteMaterial({_id:id})
              .then((res)=>{
                  console.log(res);  
              })
              .catch((err)=>{
                  console.log(err); 
              })
            Swal.fire({
              title: "Deleted",
              text: "Material deleted successfully",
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
                                <h1>Manage study materials</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Description</td>
                                            <td>Type</td>
                                            <td>Image</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                            <td>Update</td>
                                            <td>Delete</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            material.map((el,index)=>(
                                                <tr>
                                                    <td>{index+1}</td>
                                                    <td>{el.title}</td>
                                                    <td>{el.description}</td>
                                                    <td>{el.type}</td>
                                                    <td><img src={el.attachment} width={100}></img></td>
                                                    <td>{el.status?"True":"False"}</td>
                                                    <td> <Switch
                                                            className="react-switch"
                                                            onChange={()=>{
                                                                changeStatus(el._id,el.status)
                                                            }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible"
                                                        /></td>
                                                        <td><Link className="btn btn-primary" to={"/admin/updatematerial/"+el._id}>Update</Link></td>
                                                        <td><button className="btn btn-danger" onClick={()=>{
                                                            deleteMaterial(el._id)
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
