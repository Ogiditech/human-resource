import mockData from '../data/mockData.json';
import styles from '../styles/Dashboard.module.css';

function Dashboard() {
  const { stats, announcements } = mockData;

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.greeting}>
        <h1 className={styles.greetingTitle}>Welcome back!</h1>
        <p className={styles.greetingSubtitle}>
          Here's your HR dashboard overview for today.
        </p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statTile}>
          <div className={styles.statLabel}>Leave Balance</div>
          <p className={styles.statValue}>{stats.leaveBalance} days</p>
        </div>
        <div className={styles.statTile}>
          <div className={styles.statLabel}>Pending Requests</div>
          <p className={styles.statValue}>{stats.pendingRequests}</p>
        </div>
        <div className={styles.statTile}>
          <div className={styles.statLabel}>Next Payday</div>
          <p className={styles.statValue}>{stats.nextPayday}</p>
        </div>
      </div>

      <div className={styles.announcementsSection}>
        <h2>Recent Announcements</h2>
        <div className={styles.announcementsList}>
          {announcements.map((announcement) => (
            <div key={announcement.id} className={styles.announcementCard}>
              <h3 className={styles.announcementTitle}>{announcement.title}</h3>
              <p className={styles.announcementDate}>{announcement.date}</p>
              <p className={styles.announcementContent}>{announcement.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
