import { useEffect, useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import Switch from "react-switch";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function ManageSem() {
    const [semdata, setSemdata] = useState([])
    useEffect(() => {
        fetchdata()
    }, [])
    const fetchdata = () => {
        Apiservice.AllSem()
            .then((res) => {
                console.log(res);
                setSemdata(res.data.data)

            })
            .catch((err) => {
                console.log(err);

            })

    }
    const changestatus = (id, status) => {
        const payload = {
            _id: id,
            status: !status
        }
        Apiservice.changeSemStatus(payload)
            .then((res) => {
                console.log(res);
                fetchdata()

            })
            .catch((err) => {
                console.log(err);

            })
    }
    const deletesem = (id) => {
        Swal.fire({
            title: "Are you sure you want to delete sem",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes delete sem"
        }).then((result) => {
            if (result.isConfirmed) {
                Apiservice.DeleteSem({ _id: id })
                    .then((res) => {
                        console.log(res);

                    })
                    .catch((err) => {
                        console.log(err);

                    })
                Swal.fire({
                    title: "Deleted",
                    text: "Sem deleted  successfully",
                    icon: "success"
                });
            }
            fetchdata()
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
                                <h1>Manage semesters</h1>
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <td>S.no</td>
                                            <td>Name</td>
                                            <td>Description</td>
                                            <td>Status</td>
                                            <td>Action</td>
                                            <td>Update</td>
                                            <td>Delete</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            semdata.map((el, index) => (
                                                <tr>
                                                    <td>{index + 1}</td>
                                                    <td>{el.name}</td>
                                                    <td>{el.description}</td>

                                                    <td>{el.status ? "True" : "False"}</td>
                                                    <td>
                                                        <Switch
                                                            className="react-switch"
                                                            onChange={() => {
                                                                changestatus(el._id, el.status)

                                                            }}
                                                            checked={el.status}
                                                            aria-label="super secret label that is not visible" />

                                                    </td>
                                                    <td><Link to={"/admin/updatesem/" + el._id} className="btn btn-primary">Update</Link></td>
                                                    <td><button className="btn btn-danger" onClick={() => {
                                                        deletesem(el._id)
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