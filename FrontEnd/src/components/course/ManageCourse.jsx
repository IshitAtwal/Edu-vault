import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice";
import Switch from "react-switch";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";


export default function ManageCourse() {
    const [coursedata, setCoursedata] = useState([])
    const deletecourse=(id)=>{
            Swal.fire({
                    title: "Are you sure you want to delete course",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes delete course"
                }).then((result) => {
                    if (result.isConfirmed) {
                        let payload={
                            _id:id
                        }
                        Apiservice.DeleteCourse(payload)
                        .then((res)=>{
                            console.log(res);
                            fetchdata()
                            
                        })
                        .catch((err)=>{
                            console.log(err);
                            
                        })
                        Swal.fire({
                            title: "Deleted",
                            text: "Course deleted  successfully",
                            icon: "success"
                        });
                    }
                });
    }
    useEffect(() => {
        console.log("Page reloded");
        fetchdata()
    }, [])

    const fetchdata = () => {
        Apiservice.allCourses()
            .then((res) => {
                console.log(res);
                setCoursedata(res.data.data)
            })
            .catch((err) => { })
    }

    const changeStatus = (id, status) => {
        const payload = {
            _id: id,
            status: !status
        }
        Apiservice.changeCourseStatus(payload)
            .then((res) => {
                console.log(res);
                fetchdata()

            })
            .catch((err) => {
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
                                <h1>Manage courses</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Description</td>
                                            <td>Image</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                            <td>Update</td>
                                            <td>Delete</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            coursedata.map((el, index) => (
                                                <tr>
                                                    <td>{index + 1}</td>
                                                    <td>{el.name}</td>
                                                    <td>{el.description}</td>
                                                    <td><img width={100} src={el.image}></img></td>
                                                    <td>{el.status ? "True" : "False"}</td>
                                                    <td>{/*
                                                     {el.status ? <button className="btn btn-success" onClick={() => {
                                                        changeStatus(el._id, el.status)
                                                    }}>
                                                        True
                                                    </button> :
                                                        <button className="btn btn-danger" onClick={() => {
                                                            changeStatus(el._id, el.status)
                                                        }}>
                                                            False
                                                        </button>} */}
                                                        <Switch
                                                            className="react-switch"
                                                            onChange={()=>{
                                                                changeStatus(el._id,el.status)
                                                            }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible"
                                                        />
                                                    </td>
                                                    <td>
                                                        <Link to={"/admin/updatecourse/"+el._id} className="btn btn-primary">Update</Link>
                                                    </td>
                                                    <td>{
                                                        <button className="btn btn-danger" onClick={()=>{
                                                            deletecourse(el._id)
                                                        }}>Delete</button>
                                                        }</td>
                                                </tr>
                                            )
                                            )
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