import { useLayoutEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import Master from "./components/layout/Master"
import Home from "./components/pages/Home"
import About from "./components/pages/About"
import Feature from "./components/pages/Feature"
import FAQ from "./components/pages/FAQ"
import Login from "./components/auth/Login"
import { ToastContainer } from "react-toastify"
import AdminMaster from "./components/admin/adminlayout/AdminMaster"
import AddBook from "./components/book/AddBook"
import AddCourse from "./components/course/AddCourse"
import AddSem from "./components/sem/AddSem"
import ManageCourse from "./components/course/ManageCourse"
import ManageSem from "./components/sem/ManageSem"
import UpdateCourse from "./components/course/UpdateCourse"
import AllCourse from "./components/pages/AllCourse"
import ManageBooks from "./components/book/ManageBooks"
import AddMaterial from "./components/material/AddMaterial"
import UpdateSem from "./components/sem/UpdateSem"
import ManageUser from "./components/admin/user/ManageUser"
import AllSem from "./components/pages/AllSem"
import AllBook from "./components/pages/AllBook"
import ManageMaterial from "./components/material/ManageMaterial"
import UpdateMaterial from "./components/material/UpdateMaterial"
import AdminAddMaterial from "./components/material/AdminAddMaterial"
import Register from "./components/auth/Register"
import AllMaterial from "./components/pages/AllMaterial"
import AddUserBook from "./components/pages/AddUserBook"
import AddEnquiry from "./components/enquiry/AddEnquiry"
import ManageEnquiry from "./components/enquiry/ManageEnquiry"
import Error404 from "./components/pages/Error404"
import RequireSession from "./components/layout/RequireSession"

function ScrollToPage() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}


function App() {
 
  return (
    <>
    <BrowserRouter>
      <ScrollToPage />
      <Routes>
        <Route path="/" element={<Master/>}>
        <Route index element={<Home/>}/>
        <Route path="about" element={<About/>}/>
        <Route path="feature" element={<Feature/>}/>
        <Route path="faq" element={<FAQ/>}/>
        <Route path="login" element={<Login/>}/>
        <Route path="allcourse" element={<AllCourse/>}/>
        <Route path="addmaterial" element={<RequireSession title="Share study material"><AddMaterial /></RequireSession>}/>
        <Route path="allsem/:courseID" element={<AllSem/>}/>
        <Route path="allbook/:SemId" element={<AllBook/>}/>
        <Route path="allbook" element={<AllBook/>}/>
        <Route path="register" element={<Register/>}/>
        <Route path="allmaterial/:SemId" element={<AllMaterial/>}/>
        <Route path="allmaterial" element={<AllMaterial/>}/>
        <Route path="addbook" element={<RequireSession title="Share a book"><AddUserBook /></RequireSession>}/>
        <Route path="addenquiry" element={<RequireSession title="Request a resource"><AddEnquiry /></RequireSession>}/>
        </Route>

        <Route path="/admin" element={<AdminMaster/>}>
        <Route index element={<Home/>}/>
        <Route path="addcourse" element={<AddCourse/>}/>
        <Route path="addbook" element={<AddBook/>}/>
        <Route path="addsem" element={<AddSem/>}/>
        <Route path="managecourse" element={<ManageCourse/>}/>
        <Route path="managesem" element={<ManageSem/>}/>
        <Route path="updatecourse/:id" element={<UpdateCourse/>}/>
        <Route path="managebook" element={<ManageBooks/>}/>
        <Route path="updatesem/:id" element={<UpdateSem/>}/>
        <Route path="manageuser" element={<ManageUser/>}/>
        <Route path="addmaterial" element={<AdminAddMaterial/>}/>
        <Route path="managematerial" element={<ManageMaterial/>}/>
        <Route path="updatematerial/:id" element={<UpdateMaterial/>}/>
        <Route path="manageenquiry" element={<ManageEnquiry/>}/>
        </Route>


        <Route path="*" element={<Error404/>}/>

      </Routes>


    </BrowserRouter>

    
    <ToastContainer/>
    </>
  )
}

export default App
