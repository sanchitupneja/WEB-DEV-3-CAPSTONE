import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const SavedJobsContext = createContext(null)

// Session-only demo state. The final implementation should read and write saved
// opportunities through the backend so they follow the student across devices.
const initialSavedJobs = ['job-1', 'job-2', 'job-5', 'job-12', 'job-16']

export function SavedJobsProvider({ children }) {
  const [savedIds, setSavedIds] = useState(initialSavedJobs)

  const toggleSaved = useCallback((jobId) => {
    setSavedIds((current) => {
      const isCurrentlySaved = current.includes(jobId)
      if (isCurrentlySaved) {
        toast('Removed from saved jobs')
        return current.filter((id) => id !== jobId)
      }
      toast.success('Saved to your jobs')
      return [...current, jobId]
    })
  }, [])

  const clearSaved = useCallback(() => {
    setSavedIds((current) => {
      if (current.length > 0) toast.success('Saved jobs cleared')
      return []
    })
  }, [])

  const isSaved = useCallback((jobId) => savedIds.includes(jobId), [savedIds])

  const value = useMemo(
    () => ({ savedIds, toggleSaved, clearSaved, isSaved, savedCount: savedIds.length }),
    [savedIds, toggleSaved, clearSaved, isSaved],
  )

  return <SavedJobsContext.Provider value={value}>{children}</SavedJobsContext.Provider>
}

export function useSavedJobs() {
  const context = useContext(SavedJobsContext)
  if (!context) throw new Error('useSavedJobs must be used within SavedJobsProvider')
  return context
}
