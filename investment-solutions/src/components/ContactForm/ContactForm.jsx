import React, { useState } from "react";
import './ContactForm.css';

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [messages, setMessages] = useState([]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessages([
            ...messages,
            { ...formData, time: new Date().toLocaleString() }
        ]);
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setSubmitted(false), 1700); // Auto-hide success
    };

    return (
        <div className="card shadow-sm border-0 p-4">
            <h5 className="mb-4 fw-semibold">Send Us a Message</h5>
            {submitted && (
                <div className="alert alert-success" role="alert">
                    Message sent! Thank you for contacting us.
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input
                        name="name"
                        type="text"
                        className="form-control"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <input
                        name="phone"
                        type="tel"
                        className="form-control"
                        placeholder="Your Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10,15}"
                    />
                </div>
                <div className="mb-4">
          <textarea
              name="message"
              className="form-control"
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
          />
                </div>
                <button type="submit" className="btn btn-secondary w-100 fw-semibold">
                    Submit
                </button>
            </form>


            <div className="mt-4">
                <h6 className="fw-semibold mb-3">Messages List</h6>
                {messages.length === 0 && (
                    <div className="text-muted mb-3">No messages yet.</div>
                )}
                {messages.map((msg, idx) => (
                    <div key={idx} className="border p-3 rounded mb-3 bg-light">
                        <div><strong>{msg.name}</strong> <small className="text-secondary">({msg.email})</small></div>
                        {msg.phone && <div className="mb-1"><span className="text-dark">Phone:</span> {msg.phone}</div>}
                        <div className="mb-2">{msg.message}</div>
                        <div className="fs-7 text-end text-muted">{msg.time}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ContactForm;
