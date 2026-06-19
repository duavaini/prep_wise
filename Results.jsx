import { useState } from 'react'
import styles from './Results.module.css'

export default function Results({ data, company }) {
  const [tab, setTab] = useState('topics')
  const { stats, topics, problems } = data

  return (
    <div>
      {/* Stats row */}
      <div className={styles.statsGrid}>
        <StatCard num={stats.lcSolved ?? '—'} label="LC problems solved" />
        <StatCard num={stats.cfRating ?? '—'} label="CF rating" />
        <StatCard num={stats.weakCount} label={`Weak topics for ${company}`} highlight />
      </div>

      {/* Topics + Problems card */}
      <div className={styles.card}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'topics' ? styles.active : ''}`}
            onClick={() => setTab('topics')}
          >
            Topic analysis
          </button>
          <button
            className={`${styles.tab} ${tab === 'problems' ? styles.active : ''}`}
            onClick={() => setTab('problems')}
          >
            Recommended problems
          </button>
        </div>

        {tab === 'topics' && (
          <div>
            {topics.map(t => (
              <TopicRow key={t.name} topic={t} />
            ))}
          </div>
        )}

        {tab === 'problems' && (
          <div>
            {problems.map((p, i) => (
              <ProblemRow key={i} problem={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ num, label, highlight }) {
  return (
    <div className={`${styles.statCard} ${highlight ? styles.highlight : ''}`}>
      <div className={styles.statNum}>{num}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}

function TopicRow({ topic }) {
  return (
    <div className={styles.topicRow}>
      <span className={styles.topicName}>
        {topic.name}
        {topic.isCompanyFocus && <span className={styles.focusBadge}>company focus</span>}
      </span>
      <div className={styles.barWrap}>
        <div
          className={`${styles.barFill} ${topic.status === 'strong' ? styles.barStrong : styles.barWeak}`}
          style={{ width: `${topic.score}%` }}
        />
      </div>
      <span className={styles.topicPct}>{topic.score}%</span>
      <span className={`${styles.tag} ${topic.status === 'strong' ? styles.tagStrong : styles.tagWeak}`}>
        {topic.status}
      </span>
    </div>
  )
}

function ProblemRow({ problem }) {
  const diffClass = {
    Easy: styles.diffEasy,
    Medium: styles.diffMed,
    Hard: styles.diffHard,
  }[problem.difficulty] || styles.diffMed

  return (
    <div className={styles.problemRow}>
      <span className={styles.probTitle}>{problem.title}</span>
      <span className={`${styles.diff} ${diffClass}`}>{problem.difficulty}</span>
      <span className={styles.probTopic}>{problem.topic}</span>
      <a href={problem.url} target="_blank" rel="noreferrer" className={styles.probLink}>
        Solve →
      </a>
    </div>
  )
}
