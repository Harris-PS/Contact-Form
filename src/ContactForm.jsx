import { useState } from "react";

function ContactForm({formData,setFormData}){

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null); 
  
  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(values => ({...values,[name]:value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmittedData(formData);
  };


 return(
  <>
    <h1 className="heading">Contact Form</h1>
    <div className="form-container">

      <form onSubmit={handleSubmit} >
        <label>
          Name
        </label>
        <input name="name" value={formData.name} onChange={handleInput} />
        {errors.name && <p className="error">{errors.name}</p>}
        <label>
          Email
        </label>
        <input name="email" value={formData.email} onChange={handleInput} />
        {errors.email && <p className="error">{errors.email}</p>}
        <label>
          Phone
        </label>
        <input name="phone" value={formData.phone} onChange={handleInput} />
        {errors.phone && <p className="error">{errors.phone}</p>}
        <label>
          Message
        </label>
        <input name="message" value={formData.message} onChange={handleInput} />
        {errors.message && <p className="error">{errors.message}</p>}
        <button type="submit">Submit</button>

      </form>

      {submittedData && (
        <div>
          <h2>Submitted Details</h2>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Phone: {submittedData.phone}</p>
          <p>Message: {submittedData.message}</p>
        </div>
      )}

    </div>
  </>
 ) 
}

export default ContactForm

