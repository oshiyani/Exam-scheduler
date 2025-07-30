import React, { useState } from 'react';
import axios from 'axios';
import './AddExam.css';
import { useAuth } from '../context/AuthContext';

const AddExam = () => {
    const [formData, setFormData] = useState({
        examTitle: '',
        department: '',
        semester: '',
        date: '',
        startTime: '',
        endTime: '',
        examDuration: '',
        location: '',
        maximumMarks: '',
        instructions: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { token } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await axios.post(
                'https://exam-backend-nz44.onrender.com/api/exams/test',
                formData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            
            console.log('Exam added successfully:', response.data);
            alert('Exam added successfully!');
            setFormData({
                examTitle: '',
                department: '',
                semester: '',
                date: '',
                startTime: '',
                endTime: '',
                examDuration: '',
                location: '',
                maximumMarks: '',
                instructions: '',
            });
            setLoading(false);
        } catch (error) {
            console.error('Error details:', {
                status: error.response?.status,
                statusText: error.response?.statusText,
                data: error.response?.data,
                message: error.message
            });
            
            setError(`Error adding exam: ${error.response?.data?.message || error.message}`);
            setLoading(false);
        }
    };

    return (
        <div className="add-exam-container">
            <h2>Add New Exam</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="add-exam-form">
                <div className="form-group">
                    <label>Exam Title</label>
                    <input
                        type="text"
                        name="examTitle"
                        value={formData.examTitle}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Department</label>
                    <input
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Semester</label>
                    <input
                        type="text"
                        name="semester"
                        value={formData.semester}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Start Time</label>
                    <input
                        type="time"
                        name="startTime"
                        value={formData.startTime}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>End Time</label>
                    <input
                        type="time"
                        name="endTime"
                        value={formData.endTime}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Exam Duration (minutes)</label>
                    <input
                        type="number"
                        name="examDuration"
                        value={formData.examDuration}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Maximum Marks</label>
                    <input
                        type="number"
                        name="maximumMarks"
                        value={formData.maximumMarks}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Instructions</label>
                    <textarea
                        name="instructions"
                        value={formData.instructions}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Exam'}
                </button>
            </form>
        </div>
    );
};

export default AddExam;
