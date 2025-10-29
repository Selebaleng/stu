import React from 'react';

interface Feedback {
  id: number;
  studentName: string;
  courseCode: string;
  comments: string;
  rating: number;
  date: string;
}

interface FeedbackListProps {
  feedbacks: Feedback[];
  onDelete: (id: number) => void;
}

const FeedbackList: React.FC<FeedbackListProps> = ({ feedbacks, onDelete }) => {
  if (feedbacks.length === 0) {
    return (
      <div className="no-feedback">
        <h3>No feedback submitted yet</h3>
        <p>Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="feedback-list">
      <h2>Course Feedback ({feedbacks.length})</h2>
      {feedbacks.map(feedback => (
        <div key={feedback.id} className="feedback-item">
          <div className="feedback-header">
            <div className="student-info">
              <h3>{feedback.studentName}</h3>
              <div className="course-code">{feedback.courseCode}</div>
            </div>
            <div className="feedback-meta">
              <div className="feedback-date">{feedback.date}</div>
              <div className="rating">{feedback.rating}/5</div>
            </div>
          </div>
          <div className="feedback-comments">
            {feedback.comments}
          </div>
          <button
            className="delete-btn"
            onClick={() => onDelete(feedback.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;