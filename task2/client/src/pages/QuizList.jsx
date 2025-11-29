import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function QuizList() {
    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            const res = await axios.get('http://localhost:5001/api/quizzes');
            setQuizzes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="quiz-list">
            <h2>Available Quizzes</h2>
            {quizzes.length === 0 ? <p>No quizzes available. Be the first to create one!</p> : (
                quizzes.map(quiz => (
                    <div key={quiz.id} className="quiz-card">
                        <h3>{quiz.title}</h3>
                        <p>{quiz.questions.length} Questions</p>
                        <Link to={`/quizzes/${quiz.id}`} className="btn btn-primary">Take Quiz</Link>
                    </div>
                ))
            )}
        </div>
    );
}

export default QuizList;
