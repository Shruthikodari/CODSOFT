import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard({ user }) {
    const [jobs, setJobs] = useState([]);
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (user.role === 'employer') {
            fetchMyJobs();
        }
    }, [user]);

    const fetchMyJobs = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/jobs');
            const myJobs = res.data.filter(job => job.employerId === user.id);
            setJobs(myJobs);
        } catch (err) {
            console.error(err);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/jobs', {
                title,
                company,
                description,
                location,
                employerId: user.id
            });
            setMessage('Job posted successfully!');
            setTitle('');
            setCompany('');
            setDescription('');
            setLocation('');
            fetchMyJobs();
        } catch (err) {
            setMessage('Failed to post job');
        }
    };

    if (user.role === 'candidate') {
        return (
            <div className="dashboard">
                <h2>Candidate Dashboard</h2>
                <p>Welcome, {user.name}!</p>
                <p>Start searching for jobs <Link to="/jobs">here</Link>.</p>
                {/* Future: Show applied jobs */}
            </div>
        );
    }

    return (
        <div className="dashboard">
            <h2>Employer Dashboard</h2>
            <p>Welcome, {user.name}!</p>

            <div className="form-container" style={{ margin: '0' }}>
                <h3>Post a New Job</h3>
                {message && <p style={{ color: 'green' }}>{message}</p>}
                <form onSubmit={handlePostJob}>
                    <div className="form-group">
                        <label>Job Title</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Location</label>
                        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows="4"></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Post Job</button>
                </form>
            </div>

            <div className="my-jobs" style={{ marginTop: '2rem' }}>
                <h3>My Posted Jobs</h3>
                {jobs.length === 0 ? <p>No jobs posted yet.</p> : (
                    jobs.map(job => (
                        <div key={job.id} className="job-card">
                            <h4>{job.title}</h4>
                            <p>{job.company} - {job.location}</p>
                            <Link to={`/jobs/${job.id}`}>View Details</Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Dashboard;
