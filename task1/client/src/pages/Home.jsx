import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home">
            <div className="hero">
                <h1>Find Your Dream Job</h1>
                <p>Connecting talent with opportunity.</p>
                <div className="cta-buttons">
                    <Link to="/jobs" className="btn btn-primary">Browse Jobs</Link>
                    <Link to="/register" className="btn btn-secondary">Post a Job</Link>
                </div>
            </div>
            <div className="features">
                <div className="feature">
                    <h3>For Job Seekers</h3>
                    <p>Search thousands of jobs and apply with ease.</p>
                </div>
                <div className="feature">
                    <h3>For Employers</h3>
                    <p>Post jobs and find the best candidates.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
