import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-container">
            <h2>Contact Us</h2>
            <div className="contact-info">
                <div className="contact-section">
                    <h3>Email</h3>
                    <p>exam@ems.com</p>
                </div>
                <div className="contact-section">
                    <h3>Phone</h3>
                    <p>+1 (555) 123-4567</p>
                </div>
                <div className="contact-section">
                    <h3>Address</h3>
                    <p>123 Exam Street<br/>
                    Exam City, EC 12345</p>
                </div>
                <div className="contact-section">
                    <h3>Business Hours</h3>
                    <p>Monday - Friday: 9:00 AM - 5:00 PM<br/>
                    Saturday: 10:00 AM - 2:00 PM<br/>
                    Sunday: Closed</p>
                </div>
            </div>
            <div className="contact-form">
                <h3>Send us a Message</h3>
                <form>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Your Name" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Your Email" />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="Your Message" rows="5"></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
