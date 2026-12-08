import axios from "axios"
const baseUrl="/apis"
const baseUrl2="/user"

class Apiservice {
    getToken(){
        const token=sessionStorage.getItem("token")
        const header={authorization:token}  
        return{headers:header}
    }
    Login(data) {
        return axios.post(baseUrl+"/user/login", data,this.getToken())
    }
    AddCourse(data){
        return axios.post(baseUrl+"/course/add",data,this.getToken())
    }
    allCourses(data){
        return axios.post(baseUrl+"/course/all",data,this.getToken())
    }
    AddSem(data){
        return axios.post(baseUrl+"/sem/add",data,this.getToken())
    }
    changeCourseStatus(data){
        return axios.post(baseUrl+"/course/status",data,this.getToken())
    }
    AllSem(data){
        return axios.post(baseUrl+"/sem/all",data,this.getToken())
    }
    changeSemStatus(data){
        return axios.post(baseUrl+"/sem/status",data,this.getToken())
    }
    AddBook(data){
        return axios.post(baseUrl+"/book/add",data,this.getToken())
    }
    SingleCourse(data){
        return axios.post(baseUrl+"/course/single",data,this.getToken())
    }
    UpdateCourse(data){
        return axios.post(baseUrl+"/course/update",data,this.getToken())
    }
    AllUserCourse(data){
        return axios.post(baseUrl2+"/course/user/all",data,this.getToken())
    }
    AllBook(data){
        return axios.post(baseUrl+"/book/all",data,this.getToken())
    }
    ChangeBookStatus(data){
        return axios.post(baseUrl+"/book/status",data,this.getToken())
    }
    DeleteCourse(data){
        return axios.post(baseUrl+"/course/delete",data,this.getToken())
    }
    AddMaterial(data){
        return axios.post(baseUrl2+"/material/user/add",data,this.getToken())
    }
    SingleSem(data){
        return axios.post(baseUrl+"/sem/single",data,this.getToken())
    }
    UpdateSem(data){
        return axios.post(baseUrl+"/sem/update",data,this.getToken())
    }
    DeleteSem(data){
        return axios.post(baseUrl+"/sem/delete",data,this.getToken())
    }
    AllUser(data){
        return axios.post(baseUrl+"/user/all",data,this.getToken())
    }
    changeUserStatus(data){
        return axios.post(baseUrl+"/user/status",data,this.getToken())
    }
    AllUserSem(data){
        return axios.post(baseUrl2+"/sem/all",data,this.getToken())
    }
    AllUserBook(data){
        return axios.post(baseUrl2+"/book/all",data,this.getToken())
    }
    AllMaterial(data){
        return axios.post(baseUrl+"/material/all",data,this.getToken())
    }
    changeMaterialStatus(data){
        return axios.post(baseUrl+"/material/status",data,this.getToken())
    }
    DeleteMaterial(data){
        return axios.post(baseUrl+"/material/delete",data,this.getToken())
    }
    AddAdminMaterial(data){
        return axios.post(baseUrl+"/material/add",data,this.getToken())
    }
    UpdateMaterial(data){
        return axios.post(baseUrl+"/material/update",data,this.getToken())
    }
    SingleMaterial(data){
        return axios.post(baseUrl+"/material/single",data,this.getToken())
    }
    RegisterUser(data){
        return axios.post(baseUrl2+"/user/add",data,this.getToken())
    }
    AllUserMaterial(data){
        return axios.post(baseUrl2+"/material/all",data,this.getToken())
    }
    DeleteBook(data){
        return axios.post(baseUrl+"/book/delete",data,this.getToken())
    }
    AddUserBook(data){
        return axios.post(baseUrl2+"/book/add",data,this.getToken())
    }
    AddUserEnquiry(data){
        return axios.post(baseUrl2+"/enquiry/add",data,this.getToken())
    }
    ManageEnquiry(data){
        return axios.post(baseUrl+"/enquiry/all",data,this.getToken())
    }
    ChangeEnquiryStatus(data){
        return axios.post(baseUrl+"/enquiry/status",data,this.getToken())
    }
    DeleteEnquiry(data){
        return axios.post(baseUrl+"/enquiry/delete",data,this.getToken())
    }

}

export default new Apiservice
