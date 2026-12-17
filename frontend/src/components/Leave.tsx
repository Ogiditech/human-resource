import { useState } from 'react';
import mockData from '../data/mockData.json';
import styles from '../styles/Leave.module.css';

interface LeaveForm {
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
}

function Leave() {
  const [requests, setRequests] = useState(mockData.leaveRequests);
  const [formData, setFormData] = useState<LeaveForm>({
    startDate: '',
    endDate: '',
    type: 'Vacation',
    reason: ''
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate) {
      alert('Please fill in all fields');
      return;
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const newRequest = {
      id: requests.length + 1,
      employeeName: 'You',
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      days,
      status: 'Pending' as const
    };

    setRequests([newRequest, ...requests]);
    setFormData({ startDate: '', endDate: '', type: 'Vacation', reason: '' });
    alert('Leave request submitted successfully!');
  };

  return (
    <div className={styles.leaveContainer}>
      <h1 className={styles.heading}>Leave Management</h1>

      <div className={styles.formSection}>
        <h2 className={styles.formTitle}>Request Leave</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="type" className={styles.label}>Leave Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleFormChange}
                className={styles.select}
              >
                <option>Vacation</option>
                <option>Sick Leave</option>
                <option>Personal</option>
                <option>Unpaid</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="startDate" className={styles.label}>Start Date</label>
              <input
                id="startDate"
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleFormChange}
                className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="endDate" className={styles.label}>End Date</label>
              <input
                id="endDate"
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleFormChange}
                className={styles.input}
              />
            </div>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="reason" className={styles.label}>Reason (Optional)</label>
            <input
              id="reason"
              type="text"
              name="reason"
              placeholder="Why are you requesting this leave?"
              value={formData.reason}
              onChange={handleFormChange}
              className={styles.input}
            />
          </div>
          <button type="submit" className={styles.submitButton}>
            Submit Request
          </button>
        </form>
      </div>

      <div className={styles.tableSection}>
        <h2 className={styles.formTitle}>Your Leave Requests</h2>
        {requests.length > 0 ? (
          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th className={styles.th}>Start Date</th>
                <th className={styles.th}>End Date</th>
                <th className={styles.th}>Type</th>
                <th className={styles.th}>Days</th>
                <th className={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody className={styles.tbody}>
              {requests.map(req => (
                <tr key={req.id}>
                  <td className={styles.td}>{req.startDate}</td>
                  <td className={styles.td}>{req.endDate}</td>
                  <td className={styles.td}>{req.type}</td>
                  <td className={styles.td}>{req.days}</td>
                  <td className={styles.td}>
                    <span className={`${styles.statusBadge} ${styles[`status${req.status}` as keyof typeof styles]}`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className={styles.emptyState}>
            <p>No leave requests yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Leave;
