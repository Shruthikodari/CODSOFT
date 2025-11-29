import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home">
            <div className="hero">
                <h1>Test Your Knowledge</h1>
                <p>Create and take quizzes on any topic.</p>
                <div className="cta-buttons">
                    <Link to="/quizzes" className="btn btn-primary">Take a Quiz</Link>
                    <Link to="/create" className="btn btn-secondary">Create a Quiz</Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
