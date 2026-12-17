import { NavLink } from 'react-router-dom';
import styles from '../styles/Sidebar.module.css';

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h1 className={styles.title}>PeopleHub — HR Portal</h1>
      </div>
      <nav className={styles.nav}>
        <li className={styles.navItem}>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Dashboard
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink 
            to="/leave" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Leave
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink 
            to="/employees" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Employees
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink 
            to="/policies" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
          >
            Policies
          </NavLink>
        </li>
      </nav>
      <div className={styles.footer}>
        <p>&copy; 2024 PeopleHub. All rights reserved.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
