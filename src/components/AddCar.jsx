import { useState } from "react"
import axios from "axios"

function AddCar() {
  const [form, setForm] = useState({
    name: "",
    model: "",
    year: "",
    price: "",
    image: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:5000/api/cars", form)
      alert("Car added successfully 🚗")
      console.log(res.data)
    } catch (err) {
      console.error(err)
      alert("Error adding car ❌")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Car Name" onChange={handleChange} />
      <input name="model" placeholder="Model" onChange={handleChange} />
      <input name="year" placeholder="Year" type="number" onChange={handleChange} />
      <input name="price" placeholder="Price" type="number" onChange={handleChange} />
      <input name="image" placeholder="Image URL" onChange={handleChange} />
      <button type="submit">Add Car</button>
    </form>
  )
}

export default AddCar
