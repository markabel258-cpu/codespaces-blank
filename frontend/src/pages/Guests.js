import React, { useEffect, useState } from 'react';
import { guestAPI } from '../services/api';
import GuestForm from '../components/GuestForm';
import '../styles/Guests.css';

const Guests = () => {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchGuests();
  }, []);

  const fetchGuests = async () => {
    try {
      const response = await guestAPI.getAll();
      setGuests(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGuest = async (data) => {
    try {
      await guestAPI.create(data);
      fetchGuests();
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteGuest = async (id) => {
    if (window.confirm('Are you sure you want to delete this guest?')) {
      try {
        await guestAPI.delete(id);
        fetchGuests();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="guests-container">
      <div className="guests-header">
        <h1>Guests Management</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Guest'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && <GuestForm onSubmit={handleAddGuest} onCancel={() => setShowForm(false)} />}

      <div className="guests-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Room</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Total Spent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => (
              <tr key={guest.id}>
                <td>{guest.first_name} {guest.last_name}</td>
                <td>{guest.email}</td>
                <td>{guest.phone}</td>
                <td>{guest.room_number}</td>
                <td>{guest.check_in_date}</td>
                <td>{guest.check_out_date}</td>
                <td>${guest.total_spent.toFixed(2)}</td>
                <td>
                  <button 
                    className="btn-danger"
                    onClick={() => handleDeleteGuest(guest.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Guests;
