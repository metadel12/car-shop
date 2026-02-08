function TestimonialCard({ testimonial }) {
  return (
    <div className="border rounded p-4 shadow bg-white">
      <p className="italic">"{testimonial.message}"</p>
      <h3 className="mt-2 font-bold">{testimonial.name}</h3>
      <p className="text-sm text-gray-500">{testimonial.role}</p>
    </div>
  )
}

export default TestimonialCard
