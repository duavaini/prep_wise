import { useState } from 'react'
import InputForm from './components/InputForm'
import Results from './components/Results'
import { analyzeProfile } from './utils/analyzeProfile'
import styles from './App.module.css'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [company, setCompany] = useState('')

  function handleAnalyze(lcHandle, cfHandle, selectedCompany) {
    setLoading(true)
    setCompany(selectedCompany)

    // Simulate a small delay so it feels like it's working
    setTimeout(() => {
      const data = analyzeProfile(lcHandle, cfHandle, selectedCompany)
      setResults(data)
      setLoading(false)
    }, 1200)
  }

  return (
    <div className={styles.app}>
      <div className={styles.header}>
        <h1>Prepwise</h1>
        <p>Personalized DSA prep based on your submission history</p>
      </div>

      <InputForm onAnalyze={handleAnalyze} loading={loading} />

      {loading && (
        <div className={styles.loader}>
          Analyzing your profile<span>.</span><span>.</span><span>.</span>
        </div>
      )}

      {results && !loading && (
        <Results data={results} company={company} />
      )}
    </div>
  )
}
