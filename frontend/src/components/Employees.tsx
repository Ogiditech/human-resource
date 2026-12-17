import { useState, useMemo } from 'react';
import mockData from '../data/mockData.json';
import styles from '../styles/Employees.module.css';

function Employees() {
  const [searchTerm, setSearchTerm] = useState('');
  const { employees } = mockData;

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className={styles.employeesContainer}>
      <h1 className={styles.heading}>Employee Directory</h1>

      <div className={styles.searchSection}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search by name, role, department, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className={styles.tableContainer}>
        {filteredEmployees.length > 0 ? (
          <>
            <table className={styles.table}>
              <thead className={styles.thead}>
                <tr>
                  <th className={styles.th}>Name</th>
                  <th className={styles.th}>Role</th>
                  <th className={styles.th}>Department</th>
                  <th className={styles.th}>Email</th>
                </tr>
              </thead>
              <tbody className={styles.tbody}>
                {filteredEmployees.map(emp => (
                  <tr key={emp.id}>
                    <td className={styles.td}>{emp.name}</td>
                    <td className={styles.td}>{emp.role}</td>
                    <td className={styles.td}>{emp.department}</td>
                    <td className={styles.td}>
                      <a href={`mailto:${emp.email}`}>{emp.email}</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.resultCount}>
              Showing {filteredEmployees.length} of {employees.length} employees
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>
            <p>No employees found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Employees;
