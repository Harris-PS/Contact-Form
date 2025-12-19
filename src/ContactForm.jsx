function ContactForm({formData,setFormData}){


  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(values => ({...values,[name]:value}));
  }

  const handleSubmit = (e) =>{
    e.preventDefault();

    if (!formData.name.trim()){
      alert("Name is required");
    }
    if (!formData.email.trim()){
      alert("Email is required");
    }
    if (!formData.phone.trim()){
      alert("Phone number is required");
    }

    }

 return(
  <>
    <h1 className="heading">Contact Form</h1>
    <div className="form-container">

      <form onSubmit={handleSubmit} >
        <label>
          Name
        </label>
        <input name="name" value={formData.name} onChange={handleInput} />
        <label>
          Email
        </label>
        <input name="email" value={formData.email} onChange={handleInput} />
        <label>
          Phone
        </label>
        <input name="phone" value={formData.phone} onChange={handleInput} />
        <label>
          Message
        </label>
        <input name="message" value={formData.message} onChange={handleInput} />

        <button type="submit">Submit</button>

      </form>

      <h1>{formData.name}</h1>
      <h2>{formData.email}</h2>   
      <h2>{formData.phone}</h2>   
      <h2>{formData.message}</h2>    


    </div>
  </>
 ) 
}

export default ContactForm

