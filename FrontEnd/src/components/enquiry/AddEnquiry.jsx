import { useState } from "react"
import Apiservice from "../../utilities/Apiservice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function AddEnquiry() {
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [contact, setcontact] = useState("")
    const [subject, setsubject] = useState("")
    const [message, setmessage] = useState("")
    const nav = useNavigate()

    const handleform = (e) => {
        e.preventDefault()
        let payload = {
            name: name,
            email: email,
            contact: contact,
            subject: subject,
            message: message
        }
        Apiservice.AddUserEnquiry(payload)
            .then((res) => {
                console.log(res);
                toast.success(res.data.message)
                nav("/")

            })
            .catch((err) => {
                console.log(err);

            })
    }




    return (
        <>
            {/* ========================= contact style-6 start ========================= */}
            <section id="contact" className="contact-section contact-style-6">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <div className="contact-form-wrapper">
                                <h1>Request a resource</h1>
                                <form method="POST"
                                    onSubmit={handleform}

                                >
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="email">Name of User</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    className="form-input"
                                                    placeholder="name of user"
                                                    value={name}
                                                    onChange={(e) => {
                                                        setname(e.target.value)
                                                    }}
                                                />

                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number"> Your Email </label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="email of user"
                                                    value={email}
                                                    onChange={(e) => {
                                                        setemail(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Your Contact</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="contact number of user"
                                                    value={contact}
                                                    onChange={(e) => {
                                                        setcontact(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Subject</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="subject of enquiry"
                                                    value={subject}
                                                    onChange={(e) => {
                                                        setsubject(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="single-input">
                                                <label htmlFor="number">Message</label>
                                                <input
                                                    type="text"
                                                    // id="number"
                                                    // name="number"
                                                    className="form-input"
                                                    placeholder="type your enquiry"
                                                    value={message}
                                                    onChange={(e) => {
                                                        setmessage(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-button">
                                                <button type="submit" className="main-btn btn-hover">
                                                    Request a resource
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