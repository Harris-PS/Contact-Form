import { useState } from 'react'
import ContactForm from './ContactForm.jsx'


function App() {
const [formData,setFormData] = useState({name: "",email: "", phone: "", message: ""})

  return (
    <>
      <ContactForm formData ={formData} setFormData = {setFormData} />     
    </>
  )
}

export default App
