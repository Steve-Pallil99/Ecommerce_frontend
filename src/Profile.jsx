import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { useParams } from 'react-router';

function Profile() {
  const [formData, setFormData] = useState({name: '',dob: '',location: '',email: '',phone: '',about: '',experience: '',education: '',skills: '',});
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  useEffect(() => {
    axios.get(`http://localhost:3000/Profile/${id}`)
      .then((res) => {
        const data = res.data;
        if (data && data.success) {
          setFormData(data.data);
        } else if (data && data.message) {
          alert(data.message);
        } else {
          alert('Profile not found or missing information.');
        }
      })
      .catch((err) => console.error('Error fetching profile:', err));
  }, [id]);
  const handleChange = (e) => {
    if (!isEditing) return;
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSave = () => {
    axios.put(`http://localhost:3000/Profile/${id}`, formData)
      .then((res) => {
        if (res.data.success) {
          alert('Profile updated successfully!');
          setIsEditing(false);
        } else {
          alert(res.data.message || 'Error updating profile.');
        }
      })
      .catch((error) => {
        console.error('Error updating profile:', error);
        alert('Error updating profile.');
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Profile</h2>

      <Form>
        {Object.keys(formData).map((key) => (
          <Form.Group className="mb-3" controlId={key} key={key}>
            <Form.Label>{key.charAt(0).toUpperCase() + key.slice(1)}</Form.Label>
            <Form.Control as={['about', 'experience', 'education', 'skills'].includes(key) ? 'textarea' : 'input'} rows={3}type={ key === 'dob' ? 'date' : key === 'email' ? 'email' : key === 'phone' ? 'tel' :'text'} name={key} value={formData[key] || ''} readOnly={!isEditing} onChange={handleChange}/>
          </Form.Group>
        ))}

        <div className="text-center">
          {!isEditing ? (
            <Button variant="primary" onClick={() => setIsEditing(true)}> Edit </Button>
          ) : (
            <Button variant="success" onClick={handleSave}>Save </Button>
          )}
        </div>
      </Form>
    </div>
  );
}

export default Profile;