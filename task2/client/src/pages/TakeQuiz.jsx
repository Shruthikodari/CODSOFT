import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function TakeQuiz({ user }) {
    const { id } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({}); // { questionIndex: selectedOptionIndex }
    const [result, setResult] = useState(null);

    useEffect(() => {
        fetchQuiz();
    }, [id]);

    const fetchQuiz = async () => {
        try {
            const res = await axios.get(`http://localhost:5001/api/quizzes/${id}`);
            setQuiz(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOptionSelect = (qIndex, oIndex) => {
        setAnswers({ ...answers, [qIndex]: oIndex });
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post(`http://localhost:5001/api/quizzes/${id}/submit`, {
                userId: user.id,
                answers
            });
            setResult(res.data);
        } catch (err) {
            alert('Failed to submit quiz');
        }
    };

    if (!quiz) return <div>Loading...</div>;

    if (result) {
        return (
            <div className="quiz-result" style={{ textAlign: 'center', padding: '2rem' }}>
                <h2>Quiz Completed!</h2>
                <h3>Your Score: {result.score} / {result.totalQuestions}</h3>
                <p>{(result.score / result.totalQuestions) * 100}% Correct</p>
                <Link to="/quizzes" className="btn btn-primary">Back to Quizzes</Link>
            </div>
        );
    }

    return (
        <div className="take-quiz">
            <h2>{quiz.title}</h2>
            {quiz.questions.map((q, qIndex) => (
                <div key={qIndex} className="question-card">
                    <h4>{qIndex + 1}. {q.question}</h4>
                    <div className="options">
                        {q.options.map((option, oIndex) => (
                            <div
                                key={oIndex}
                                className={`option ${answers[qIndex] === oIndex ? 'selected' : ''}`}
                                onClick={() => handleOptionSelect(qIndex, oIndex)}
                            >
                                {option}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <button
                onClick={handleSubmit}
                className="btn btn-primary"
                disabled={Object.keys(answers).length !== quiz.questions.length}
            >
                Submit Quiz
            </button>
        </div>
    );
}

export default TakeQuiz;
