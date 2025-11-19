import React from 'react';

const Dashboard = () => {
  const stats = [
    { id: 1, label: 'Total Revenue', value: '$125,430', trend: '+12.5%' },
    { id: 2, label: 'Active Users', value: '2,342', trend: '+8.2%' },
    { id: 3, label: 'Conversion Rate', value: '24.8%', trend: '+3.1%' },
    { id: 4, label: 'Avg. Order Value', value: '$450', trend: '+5.7%' },
  ];

  const recentItems = [
    { id: 1, title: 'New customer acquisition', description: 'Added 25 new customers this week', time: '2 hours ago' },
    { id: 2, title: 'Product launch', description: 'Successfully launched new feature', time: '5 hours ago' },
    { id: 3, title: 'Team meeting', description: 'Quarterly review meeting scheduled', time: '1 day ago' },
    { id: 4, title: 'Sales target', description: 'Achieved 85% of monthly target', time: '2 days ago' },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="dashboard">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome to your analytics dashboard</p>
        </header>

        <div className="dashboard-stats">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-box">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-trend">{stat.trend}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-content">
          <div className="content-section">
            <h2 className="section-title">Recent Activity</h2>
            <div className="activity-list">
              {recentItems.map((item) => (
                <div key={item.id} className="activity-item">
                  <div className="activity-dot"></div>
                  <div className="activity-content">
                    <h3 className="activity-title">{item.title}</h3>
                    <p className="activity-description">{item.description}</p>
                    <span className="activity-time">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="content-section">
            <h2 className="section-title">Quick Actions</h2>
            <div className="actions-grid">
              <div className="action-card">
                <div className="action-icon">📊</div>
                <div className="action-label">View Reports</div>
              </div>
              <div className="action-card">
                <div className="action-icon">👥</div>
                <div className="action-label">Manage Users</div>
              </div>
              <div className="action-card">
                <div className="action-icon">⚙️</div>
                <div className="action-label">Settings</div>
              </div>
              <div className="action-card">
                <div className="action-icon">📈</div>
                <div className="action-label">Analytics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

const styles = `
.dashboard {
  width: 100%;
  min-height: 100vh;
  background:rgb(181, 193, 214);
  padding: 40px;
  box-sizing: border-box;
}

.dashboard-header {
  margin-bottom: 40px;
}

.dashboard-title {
  font-size: 36px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px 0;
}

.dashboard-subtitle {
  font-size: 16px;
  color: #6B7280;
  margin: 0;
}

.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.stat-box {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-box:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.stat-label {
  font-size: 14px;
  color: #6B7280;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
}

.stat-trend {
  font-size: 14px;
  color: #10B981;
  font-weight: 600;
}

.dashboard-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.content-section {
  background:rgb(240, 233, 233);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 20px 0;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  transition: background 0.2s ease;
}

.activity-item:hover {
  background: #F9FAFB;
}

.activity-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #6366F1;
  margin-top: 6px;
  flex-shrink: 0;
}

.activity-content {
  flex: 1;
}

.activity-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 4px 0;
}

.activity-description {
  font-size: 14px;
  color: #6B7280;
  margin: 0 0 8px 0;
}

.activity-time {
  font-size: 12px;
  color: #9CA3AF;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.action-card {
  background: #F9FAFB;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.action-card:hover {
  background: #F3F4F6;
  border-color: #E5E7EB;
  transform: translateY(-2px);
}

.action-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.action-label {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
}

@media (max-width: 768px) {
  .dashboard {
    padding: 24px;
  }

  .dashboard-title {
    font-size: 28px;
  }

  .dashboard-stats {
    grid-template-columns: 1fr;
  }

  .dashboard-content {
    grid-template-columns: 1fr;
  }

  .actions-grid {
    grid-template-columns: 1fr;
  }
}
`;

