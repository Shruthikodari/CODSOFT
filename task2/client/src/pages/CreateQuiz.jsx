import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateQuiz({ user }) {
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([
        { question: '', options: ['', '', '', ''], correctOptionIndex: 0 }
    ]);
    const navigate = useNavigate();

    const handleQuestionChange = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    const addQuestion = () => {
        setQuestions([...questions, { question: '', options: ['', '', '', ''], correctOptionIndex: 0 }]);
    };

    const removeQuestion = (index) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5001/api/quizzes', {
                title,
                questions,
                creatorId: user.id
            });
            navigate('/quizzes');
        } catch (err) {
            alert('Failed to create quiz');
        }
    };

    return (
        <div className="create-quiz">
            <h2>Create a New Quiz</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Quiz Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        placeholder="e.g., General Knowledge Quiz"
                    />
                </div>

                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="question-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <h4>Question {qIndex + 1}</h4>
                            {questions.length > 1 && (
                                <button type="button" onClick={() => removeQuestion(qIndex)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
                            )}
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                value={q.question}
                                onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)}
                                required
                                placeholder="Enter question text"
                            />
                        </div>

                        <div className="options-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {q.options.map((option, oIndex) => (
                                <div key={oIndex} className="form-group">
                                    <input
                                        type="text"
                                        value={option}
                                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                        required
                                        placeholder={`Option ${oIndex + 1}`}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="form-group">
                            <label>Correct Answer:</label>
                            <select
                                value={q.correctOptionIndex}
                                onChange={(e) => handleQuestionChange(qIndex, 'correctOptionIndex', parseInt(e.target.value))}
                            >
                                {q.options.map((_, index) => (
                                    <option key={index} value={index}>Option {index + 1}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                ))}

                <button type="button" onClick={addQuestion} className="btn btn-secondary" style={{ marginRight: '1rem' }}>+ Add Question</button>
                <button type="submit" className="btn btn-primary">Create Quiz</button>
            </form>
        </div>
    );
}

export default CreateQuiz;
