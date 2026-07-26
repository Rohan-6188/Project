// src/pages/AdminFeedbacks.js
import React, { useEffect, useState } from 'react';
import './AdminFeedbacks.css';

const AdminFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8081/feedback') // GET all feedbacks
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error('Error fetching feedback:', err));
  }, []);

  return (
    <div className="admin-feedbacks">
      <h2>All Customer Feedbacks</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Number</th>
            <th>Comments</th>
            <th>Rating 1</th>
            <th>Rating 2</th>
            <th>Rating 3</th>
            <th>Rating 4</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((f, i) => (
            <tr key={i}>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.number}</td>
              <td>{f.comments}</td>
              <td>{f.productQuality1}</td>
              <td>{f.overallSatisfaction}</td>
              <td>{f.storeCollection}</td>
              <td>{f.productQuality2}</td>
              <td>{new Date(f.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminFeedbacks;
