import React, { useState } from 'react';

const GuestForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    room_number: '',
    check_in_date: '',
    check_out_date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      room_number: '',
      check_in_date: '',
      check_out_date: '',
    });
  };

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      <h3>Add New Guest</h3>
      <div className="form-group">
        <label>First Name</label>
        <input
          type="text"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          required
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Last Name</label>
        <input
          type="text"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          required
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Room Number</label>
        <input
          type="text"
          name="room_number"
          value={formData.room_number}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Check-in Date</label>
        <input
          type="date"
          name="check_in_date"
          value={formData.check_in_date}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Check-out Date</label>
        <input
          type="date"
          name="check_out_date"
          value={formData.check_out_date}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-buttons">
        <button type="submit" className="btn-primary">Add Guest</button>
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default GuestForm;
