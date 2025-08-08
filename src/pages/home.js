import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container mt-5 ">

      <div
        className="container-fluid py-5 text-center mb-4"
        style={{
          backgroundColor: 'rgba(220, 230, 245, 0.95)', // light bluish background
          borderRadius: '20px',
          color: '#000000', // black text
        }}
      >
        <h1 className="display-5 fw-bold">Book Health Appointments Easily</h1>
        <p className="fs-5 text-dark">
          Connect with trusted doctors and clinics anytime, anywhere.
        </p>
        <Link to="/booking" className="btn btn-dark btn-lg mt-3">
          Book Now
        </Link>
      </div>


      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
              className="card-img-top p-3"
              alt="Doctor"
              style={{ height: '180px', objectFit: 'contain' }}
            />
            <div className="card-body">
              <h5 className="card-title">Doctors</h5>
              <p className="card-text">Book appointments with top local doctors and specialists.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3048/3048121.png"
              className="card-img-top p-3"
              alt="Salon"
              style={{ height: '180px', objectFit: 'contain' }}
            />
            <div className="card-body">
              <h5 className="card-title">Salons</h5>
              <p className="card-text">Schedule your next haircut or beauty service in seconds.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1995/1995487.png"
              className="card-img-top p-3"
              alt="Tutor"
              style={{ height: '180px', objectFit: 'contain' }}
            />
            <div className="card-body">
              <h5 className="card-title">Tutors</h5>
              <p className="card-text">Find and book tutoring sessions from qualified educators.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
