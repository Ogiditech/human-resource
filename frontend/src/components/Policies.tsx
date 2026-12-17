import { useState } from 'react';
import mockData from '../data/mockData.json';
import styles from '../styles/Policies.module.css';

interface ExpandedState {
  [key: number]: boolean;
}

function Policies() {
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const { policies } = mockData;

  const togglePolicy = (id: number) => {
    setExpanded(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className={styles.policiesContainer}>
      <h1 className={styles.heading}>HR Policies</h1>

      <div className={styles.accordion}>
        {policies.map(policy => (
          <div key={policy.id} className={styles.accordionItem}>
            <button
              className={`${styles.accordionHeader} ${expanded[policy.id] ? styles.active : ''}`}
              onClick={() => togglePolicy(policy.id)}
              aria-expanded={expanded[policy.id]}
              aria-controls={`policy-${policy.id}`}
            >
              {policy.title}
              <span className={styles.accordionIcon}>▼</span>
            </button>
            <div
              id={`policy-${policy.id}`}
              className={`${styles.accordionContent} ${expanded[policy.id] ? styles.active : ''}`}
            >
              <p className={styles.policyText}>{policy.content}</p>
            </div>
          </div>
        ))}
      </div>

      {policies.length === 0 && (
        <div className={styles.noDataMessage}>
          <p>No policies available at the moment.</p>
        </div>
      )}
    </div>
  );
}

export default Policies;
