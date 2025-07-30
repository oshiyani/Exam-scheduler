import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ListExams.css';

const ListExams = () => {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('https://exam-backend-nz44.onrender.com/api/exams', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setExams(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching exams:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this exam?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`https://exam-backend-nz44.onrender.com/api/exams/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                // Refresh the list
                fetchExams();
            } catch (error) {
                console.error('Error deleting exam:', error);
                alert('Error deleting exam. Please try again.');
            }
        }
    };

    return (
        <div className="list-exams-container">
            <h2>Exam List</h2>
            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                <table className="exams-table">
                    <thead>
                        <tr>
                            <th>Exam Title</th>
                            <th>Department</th>
                            <th>Semester</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Duration</th>
                            <th>Location</th>
                            <th>Max Marks</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {exams.map((exam) => (
                            <tr key={exam.id}>
                                <td>{exam.examTitle}</td>
                                <td>{exam.department}</td>
                                <td>{exam.semester}</td>
                                <td>{new Date(exam.date).toLocaleDateString()}</td>
                                <td>{exam.startTime} - {exam.endTime}</td>
                                <td>{exam.examDuration} mins</td>
                                <td>{exam.location}</td>
                                <td>{exam.maximumMarks}</td>
                                <td>
                                    <button 
                                        onClick={() => handleDelete(exam.id)}
                                        className="delete-btn"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ListExams;
