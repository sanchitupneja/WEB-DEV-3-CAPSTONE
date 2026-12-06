import ApplicantsPage from './ApplicantsPage'

export default function ShortlistedPage() {
  return (
    <ApplicantsPage
      variant="shortlisted"
      initialStatus="Shortlisted"
      eyebrow="Talent pipeline"
      title="Shortlisted candidates"
      description="Candidates you have moved forward for a closer look. Review their profile, notes and next hiring step."
    />
  )
}
