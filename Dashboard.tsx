import React from 'react';

interface Feedback {
  id: number;
  studentName: string;
  courseCode: string;
  comments: string;
  rating: number;
  date: string;
}

interface DashboardProps {
  feedbacks: Feedback[];
}

interface CourseData {
  count: number;
  totalRating: number;
}

const Dashboard: React.FC<DashboardProps> = ({ feedbacks }) => {
  const totalFeedbacks = feedbacks.length;
  const averageRating = totalFeedbacks > 0 
    ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / totalFeedbacks).toFixed(1)
    : 0;

  // Calculate course distribution
  const courseDistribution = feedbacks.reduce((acc: Record<string, CourseData>, feedback) => {
    const course = feedback.courseCode;
    if (!acc[course]) {
      acc[course] = { count: 0, totalRating: 0 };
    }
    acc[course].count++;
    acc[course].totalRating += feedback.rating;
    return acc;
  }, {});

  // Calculate rating distribution
  const ratingDistribution = Array(5).fill(0);
  feedbacks.forEach(feedback => {
    ratingDistribution[feedback.rating - 1]++;
  });

  return (
    <div className="dashboard">
      <h2>Feedback Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalFeedbacks}</div>
          <div className="stat-label">Total Feedbacks</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{averageRating}</div>
          <div className="stat-label">Average Rating</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {Object.keys(courseDistribution).length}
          </div>
          <div className="stat-label">Courses Rated</div>
        </div>
      </div>

      {totalFeedbacks > 0 && (
        <>
          <div className="course-breakdown">
            <h3>Course Breakdown</h3>
            {Object.entries(courseDistribution).map(([course, data]) => (
              <div key={course} className="course-item">
                <div>
                  <strong>{course}</strong>
                  <div>{data.count} feedback(s)</div>
                </div>
                <div className="rating-stars">
                  Avg: {(data.totalRating / data.count).toFixed(1)}/5
                </div>
              </div>
            ))}
          </div>

          <div className="course-breakdown">
            <h3>Rating Distribution</h3>
            {ratingDistribution.map((count, index) => (
              <div key={index + 1} className="course-item">
                <div>
                  <strong>{index + 1} Star{index + 1 !== 1 ? 's' : ''}</strong>
                </div>
                <div>{count} feedback(s)</div>
              </div>
            ))}
          </div>
        </>
      )}

      {totalFeedbacks === 0 && (
        <div className="no-feedback">
          <h3>No data available</h3>
          <p>Submit some feedback to see dashboard analytics</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;