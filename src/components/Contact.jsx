import React from 'react';
import useForm from '../hooks/useForm'; // Custom hook for form management
import './Contact.css';

// Contact component with a form for user inquiries
const Contact = () => {
  // Use custom hook to manage form state
  const { formData, handleChange, resetForm } = useForm({ name: '', email: '', message: '' });

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent!'); // Placeholder for actual submission logic
    resetForm(); // Reset form after submission
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default Contact;