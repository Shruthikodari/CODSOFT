const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

// Get all jobs
router.get('/', (req, res) => {
    const db = readDB();
    res.json(db.jobs);
});

// Get job by ID
router.get('/:id', (req, res) => {
    const db = readDB();
    const job = db.jobs.find(j => j.id === req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
});

// Create job (Employer only - simple check)
router.post('/', (req, res) => {
    const { title, company, description, location, employerId } = req.body;
    const db = readDB();

    const newJob = {
        id: Date.now().toString(),
        title,
        company,
        description,
        location,
        employerId,
        postedAt: new Date().toISOString()
    };

    db.jobs.push(newJob);
    writeDB(db);

    res.status(201).json(newJob);
});

// Apply for job
router.post('/:id/apply', (req, res) => {
    const { candidateId, resumeLink } = req.body;
    const jobId = req.params.id;
    const db = readDB();

    const job = db.jobs.find(j => j.id === jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const application = {
        id: Date.now().toString(),
        jobId,
        candidateId,
        resumeLink,
        appliedAt: new Date().toISOString()
    };

    db.applications.push(application);
    writeDB(db);

    res.status(201).json({ message: 'Application submitted successfully' });
});

// Get applications for a job (Employer)
router.get('/:id/applications', (req, res) => {
    const jobId = req.params.id;
    const db = readDB();
    const apps = db.applications.filter(a => a.jobId === jobId);
    res.json(apps);
});

module.exports = router;
