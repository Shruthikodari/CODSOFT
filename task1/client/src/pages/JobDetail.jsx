import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function JobDetail({ user }) {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [resumeLink, setResumeLink] = useState('');
    const [message, setMessage] = useState('');
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchJob();
    }, [id]);

    useEffect(() => {
        if (user && user.role === 'employer' && job && job.employerId === user.id) {
            fetchApplications();
        }
    }, [user, job]);

    const fetchJob = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
            setJob(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchApplications = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/jobs/${id}/applications`);
            setApplications(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleApply = async (e) => {
        e.preventDefault();
        if (!user) return alert('Please login to apply');

        try {
            await axios.post(`http://localhost:5000/api/jobs/${id}/apply`, {
                candidateId: user.id,
                resumeLink
            });
            setMessage('Application submitted successfully!');
            setResumeLink('');
        } catch (err) {
            setMessage('Failed to apply');
        }
    };

    if (!job) return <div>Loading...</div>;

    return (
        <div className="job-detail">
            <h2>{job.title}</h2>
            <h3>{job.company}</h3>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Posted:</strong> {new Date(job.postedAt).toLocaleDateString()}</p>
            <div className="description" style={{ margin: '2rem 0', whiteSpace: 'pre-wrap' }}>
                {job.description}
            </div>

            {user && user.role === 'candidate' && (
                <div className="apply-section form-container" style={{ margin: '0' }}>
                    <h3>Apply for this Job</h3>
                    {message && <p style={{ color: 'green' }}>{message}</p>}
                    <form onSubmit={handleApply}>
                        <div className="form-group">
                            <label>Resume Link (Google Drive, LinkedIn, etc.)</label>
                            <input
                                type="text"
                                value={resumeLink}
                                onChange={(e) => setResumeLink(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Submit Application</button>
                    </form>
                </div>
            )}

            {user && user.role === 'employer' && job.employerId === user.id && (
                <div className="applications-section" style={{ marginTop: '2rem' }}>
                    <h3>Applications ({applications.length})</h3>
                    {applications.length === 0 ? <p>No applications yet.</p> : (
                        <ul>
                            {applications.map(app => (
                                <li key={app.id} style={{ background: '#fff', padding: '1rem', marginBottom: '0.5rem', borderRadius: '4px' }}>
                                    <strong>Candidate ID:</strong> {app.candidateId} <br />
                                    <strong>Resume:</strong> <a href={app.resumeLink} target="_blank" rel="noopener noreferrer">{app.resumeLink}</a> <br />
                                    <strong>Applied:</strong> {new Date(app.appliedAt).toLocaleString()}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

            <div style={{ marginTop: '2rem' }}>
                <Link to="/jobs">Back to Jobs</Link>
            </div>
        </div>
    );
}

export default JobDetail;
