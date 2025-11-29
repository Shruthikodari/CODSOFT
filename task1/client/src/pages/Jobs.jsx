import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/jobs');
            setJobs(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="jobs-page">
            <h2>Job Listings</h2>
            <div className="search-bar" style={{ marginBottom: '2rem' }}>
                <input
                    type="text"
                    placeholder="Search by title, company, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                />
            </div>

            <div className="job-list">
                {filteredJobs.length === 0 ? <p>No jobs found.</p> : (
                    filteredJobs.map(job => (
                        <div key={job.id} className="job-card">
                            <h3>{job.title}</h3>
                            <p><strong>{job.company}</strong> - {job.location}</p>
                            <p>{job.description.substring(0, 100)}...</p>
                            <Link to={`/jobs/${job.id}`} className="btn btn-secondary">View Details</Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Jobs;
