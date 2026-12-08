import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


export default function AdminHeader() {
    const nav = useNavigate()
    const logout = () => {
        Swal.fire({
            title: "Are you sure you want to logout",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes logout"
        }).then((result) => {
            if (result.isConfirmed) {
                sessionStorage.clear()
                nav("/")
                Swal.fire({
                    title: "Logout",
                    text: "Logout successfull",
                    icon: "success"
                });
            }
        });
    }
    return (
        <>
            {/* ========================= header start ========================= */}
            <header className="header">
                <div className="navbar-area">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-12">
                                <nav className="navbar navbar-expand-lg">
                                    {/* <Link className="navbar-brand" to="index.html">
                                        <img src="https://res.cloudinary.com/dnxng3fkk/image/upload/v1768040565/hyifomue9t7qwbupw5uf.jpg" alt="Logo" width={50}/>
                                    </Link> */}
                                    <button
                                        className="navbar-toggler"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#navbarSupportedContent"
                                        aria-controls="navbarSupportedContent"
                                        aria-expanded="false"
                                        aria-label="Toggle navigation"
                                    >
                                        <span className="toggler-icon" />
                                        <span className="toggler-icon" />
                                        <span className="toggler-icon" />
                                    </button>
                                    <div
                                        className="collapse navbar-collapse sub-menu-bar"
                                        id="navbarSupportedContent"
                                    >
                                        <div className="ms-auto">

                                            <ul id="nav" className="navbar-nav ms-auto">
                                                <li className="nav-item">
                                                    <div className="dropdown  navbar navbar-expand-lg" >
                                                        <a className=" btn-hover dropdown-toggle navbar-nav ms-auto " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            Course
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            <li><Link class="dropdown-item" to="/admin/addcourse">Add Course
                                                            </Link></li>
                                                            <li><Link class="dropdown-item" to="/admin/managecourse">Manage Course</Link></li>
                                                        </ul>
                                                    </div>
                                                </li>

                                                <li className="nav-item">
                                                    <div className="dropdown toggler-icon navbar navbar-expand-lg">
                                                        <a className="btn-hover dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            Sem
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            <li><Link class="dropdown-item" to="/admin/addsem">Add Sem
                                                            </Link></li>
                                                            <li><Link class="dropdown-item" to="/admin/managesem">Manage Sem</Link></li>
                                                        </ul>
                                                    </div>

                                                </li>
                                                <li className="nav-item">
                                                    <div className="dropdown toggler-icon navbar navbar-expand-lg">
                                                        <a className="btn-hover dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            Book
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            <li><Link class="dropdown-item" to="/admin/addbook">Add Book
                                                            </Link></li>
                                                            <li><Link class="dropdown-item" to="/admin/managebook">Manage Book</Link></li>
                                                        </ul>
                                                    </div>

                                                </li>
                                                <li className="nav-item">
                                                    <div className="dropdown toggler-icon navbar navbar-expand-lg">
                                                        <a className="btn-hover dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            User
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            <li><Link class="dropdown-item" to="/admin/manageuser">Manage User
                                                            </Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                <li className="nav-item">
                                                    <div className="dropdown toggler-icon navbar navbar-expand-lg">
                                                        <a className="btn-hover dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            Material
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            <li><Link class="dropdown-item" to="/admin/addmaterial">Add Material
                                                            </Link></li>
                                                            <li><Link class="dropdown-item" to="/admin/managematerial">Manage Material
                                                            </Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                 <li className="nav-item">
                                                    <div className="dropdown toggler-icon navbar navbar-expand-lg">
                                                        <a className="btn-hover dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                            Enquiry
                                                        </a>

                                                        <ul class="dropdown-menu">
                                                            
                                                            <li><Link class="dropdown-item" to="/admin/manageenquiry">Manage Enquiry
                                                            </Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    {/* navbar collapse */}
                                    <div className="header-btn">
                                        {
                                            sessionStorage.getItem("isLogin") == "true" ? <button className="main-btn btn-hover" onClick={logout}>Logout</button> :
                                                <link className="main-btn btn-hover" to="/login">Login</link>
                                        }
                                    </div>

                                </nav>
                                {/* navbar */}
                            </div>
                        </div>
                        {/* row */}
                    </div>
                    {/* container */}
                </div>
                {/* navbar area */}
            </header>
            {/* ========================= header end ========================= */}
        </>
    )
}