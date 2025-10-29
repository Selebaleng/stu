import React, { useState } from 'react';

interface FeedbackFormData {
  studentName: string;
  courseCode: string;
  comments: string;
  rating: number;
}

interface FeedbackFormProps {
  onSubmit: (feedback: FeedbackFormData) => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FeedbackFormData>({
    studentName: '',
    courseCode: '',
    comments: '',
    rating: 0
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    
    if (!formData.courseCode.trim()) {
      newErrors.courseCode = 'Course code is required';
    }
    
    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required';
    } else if (formData.comments.length < 10) {
      newErrors.comments = 'Comments must be at least 10 characters long';
    }
    
    if (formData.rating === 0) {
      newErrors.rating = 'Please select a rating';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      onSubmit(formData);
      setFormData({
        studentName: '',
        courseCode: '',
        comments: '',
        rating: 0
      });
      setErrors({});
      setIsSubmitting(false);
      
      // Show success message
      alert('Feedback submitted successfully!');
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleRatingClick = (rating: number) => {
    setFormData(prev => ({
      ...prev,
      rating: rating
    }));
    
    if (errors.rating) {
      setErrors(prev => ({
        ...prev,
        rating: ''
      }));
    }
  };

  return (
    <div className="feedback-form">
      <h2>Submit Course Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          {errors.studentName && (
            <div className="error-message">{errors.studentName}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="courseCode">Course Code *</label>
          <input
            type="text"
            id="courseCode"
            name="courseCode"
            value={formData.courseCode}
            onChange={handleChange}
            placeholder="e.g., BIWA2110"
          />
          {errors.courseCode && (
            <div className="error-message">{errors.courseCode}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="comments">Comments *</label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Share your thoughts about the course..."
          />
          {errors.comments && (
            <div className="error-message">{errors.comments}</div>
          )}
        </div>

        <div className="form-group">
          <label>Rating *</label>
          <div className="rating-options">
            {[1, 2, 3, 4, 5].map((star) => (
              <div
                key={star}
                className={`rating-option ${
                  formData.rating === star ? 'selected' : ''
                }`}
                onClick={() => handleRatingClick(star)}
              >
                {star} {star === 1 ? 'Star' : 'Stars'}
              </div>
            ))}
          </div>
          {errors.rating && (
            <div className="error-message">{errors.rating}</div>
          )}
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;