import React, { useState } from 'react';

function Dashboard() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      service: 'Haircut',
      date: '2025-08-10',
      time: '10:00 AM'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      service: 'Consultation',
      date: '2025-08-12',
      time: '2:00 PM'
    }
  ]);

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <p className="text-muted">Welcome! Here are your upcoming appointments.</p>

      <div className="table-responsive mt-4">
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length > 0 ? (
              appointments.map(function (appt, index) {
                return (
                  <tr key={appt.id}>
                    <td>{index + 1}</td>
                    <td>{appt.name}</td>
                    <td>{appt.email}</td>
                    <td>{appt.service}</td>
                    <td>{appt.date}</td>
                    <td>{appt.time}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
