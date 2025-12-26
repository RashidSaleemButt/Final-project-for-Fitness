import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "89b07247-ac89-455a-ae54-89912038a87e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>SEND US YOUR PROBLEM</h3>
        <p>
          Just let us know where you're struggling form, fitness, or just feeling like a newbie! Our new Hero of Gym Sense is here to spot you, guide you, and get you lifting with confidence.
        </p>
        <ul>
          <li>
            <span className="contact-icon">&#9993;</span>
            rashidbutt0309@gmail.com
          </li>
          <li>
            <span className="contact-icon">&#128222;</span>
            +92 309 1982012
          </li>
          <li>
            <span className="contact-icon">&#127968;</span>
            Lahore, Pakistan
          </li>
        </ul>
      </div>
      <div className="contact-col contact-form">
        <form onSubmit={onSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="hidden" name="replyto" value="email" />
          <textarea name="message" placeholder="Describe your problem..." rows={5} required />
          <button type="submit">Sumbit Here</button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;