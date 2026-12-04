import React from 'react'
import "./contact.css"
import {HiOutlineMail} from "react-icons/hi"


const Contact = () => {
    return (
        <section id='contact'>
            <h5> Get In Touch</h5>
            <h2>Contact Me</h2> 
            <div className= "container contact_container">
                <div className= "contact_options">
                    <article className="contact_option">
                        <HiOutlineMail className="contact_option-icon"/>
                        <h4>Email</h4>
                        <h5>linshengyisun@gmail.com</h5>
                        <a href="mailto:linshengyisun@gmail.com">Send a message</a>
                    </article>    
                </div>
            </div>
           
        </section>
    )
}

export default Contact
