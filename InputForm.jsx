import { useState } from 'react'
import styles from './InputForm.module.css'

const COMPANIES = ['Google', 'Microsoft', 'Adobe', 'Visa', 'Razorpay', 'Sprinklr', 'Texas Instruments', 'Amazon']

export default function InputForm({ onAnalyze, loading }) {
  const [lcHandle, setLcHandle] = useState('')
  const [cfHandle, setCfHandle] = useState('')
  const [company, setCompany] = useState('')
  const [error, setError] = useState('')

  function handleSubmit() {
    setError('')
    if (!lcHandle && !cfHandle) {
      setError('Enter at least one handle.')
      return
    }
    if (!company) {
      setError('Select a target company.')
      return
    }
    onAnalyze(lcHandle, cfHandle, company)
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.sectionTitle}>Your handles</h2>
      <div className={styles.inputRow}>
        <div className={styles.inputGroup}>
          <label>Leetcode username</label>
          <input
            type="text"
            placeholder="e.g. vaini123"
            value={lcHandle}
            onChange={e => setLcHandle(e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Codeforces username</label>
          <input
            type="text"
            placeholder="e.g. tourist"
            value={cfHandle}
            onChange={e => setCfHandle(e.target.value)}
          />
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Target company</h2>
      <div className={styles.companyGrid}>
        {COMPANIES.map(c => (
          <button
            key={c}
            className={`${styles.companyBtn} ${company === c ? styles.active : ''}`}
            onClick={() => setCompany(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <button
        className={styles.analyzeBtn}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? 'Analyzing...' : 'Analyze my profile →'}
      </button>
    </div>
  )
}
