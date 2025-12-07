import React, { useState } from "react";

export default function UserForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    medicalConditions: []
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData(prev => {
        const conditions = checked
          ? [...prev.medicalConditions, value]
          : prev.medicalConditions.filter(item => item !== value);
        return { ...prev, medicalConditions: conditions };
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <div>
        <label>Age: </label>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />
      </div>
      <div>
        <label>Weight (kg): </label>
        <input type="number" name="weight" value={formData.weight} onChange={handleChange} required />
      </div>
      <div>
        <label>Height (cm): </label>
        <input type="number" name="height" value={formData.height} onChange={handleChange} required />
      </div>
      <div>
        <label>Medical Conditions:</label><br />
        <label><input type="checkbox" value="diabetes" onChange={handleChange} /> Diabetes</label><br />
        <label><input type="checkbox" value="cardiac" onChange={handleChange} /> Cardiac Issues</label><br />
        <label><input type="checkbox" value="bp" onChange={handleChange} /> High BP</label>
      </div>
      <button type="submit">Get Meal</button>
    </form>
  );
}

