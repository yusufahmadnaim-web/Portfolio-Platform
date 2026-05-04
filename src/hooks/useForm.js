import { useState } from 'react';

// Custom hook for managing form state
// Takes initial state object and returns form data, change handler, and reset function
const useForm = (initialState) => {
  // State to hold the form data
  const [formData, setFormData] = useState(initialState);

  // Handler for input changes, updates the corresponding field in formData
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Function to reset form to initial state
  const resetForm = () => {
    setFormData(initialState);
  };

  // Return the form utilities
  return { formData, handleChange, resetForm };
};

export default useForm;