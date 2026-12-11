import mongoose from 'mongoose'

export const APPLICATION_STATUSES = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected']
const TIMELINE_STEPS = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Selected']

function addDays(dateValue, days) {
  const date = new Date(dateValue)
  date.setDate(date.getDate() + days)
  return date
}

export function buildTimeline(status, appliedAt = new Date()) {
  const reachedIndex = TIMELINE_STEPS.indexOf(status)
  const isRejected = status === 'Rejected'
  const finalIndex = isRejected ? 2 : reachedIndex

  return TIMELINE_STEPS.map((step, index) => {
    const completed = isRejected ? index < finalIndex : index <= finalIndex
    const current = !isRejected && index === reachedIndex
    return {
      status: step,
      date: completed ? addDays(appliedAt, index * 3) : null,
      completed,
      current,
      note:
        step === 'Applied'
          ? 'Application submitted successfully'
          : step === 'Under Review'
            ? 'Hiring team is reviewing your profile'
            : step === 'Shortlisted'
              ? 'Profile selected for the next stage'
              : step === 'Interview'
                ? 'Interview scheduled with the hiring team'
                : completed
                  ? 'Offer extended by the company'
                  : 'Awaiting previous stage',
    }
  })
}

const timelineSchema = new mongoose.Schema(
  {
    status: String,
    date: Date,
    completed: Boolean,
    current: Boolean,
    note: String,
  },
  { _id: false },
)

const interviewSchema = new mongoose.Schema(
  {
    date: String,
    time: String,
    mode: String,
    interviewer: String,
    meetingLabel: String,
  },
  { _id: false },
)

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    status: { type: String, enum: APPLICATION_STATUSES, default: 'Applied' },
    appliedAt: { type: Date, default: Date.now },
    note: { type: String, default: '' },
    coverLetter: { type: String, default: '' },
    resumeName: { type: String, default: '' },
    timeline: { type: [timelineSchema], default: [] },
    interview: { type: interviewSchema, default: null },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    recruiterNotes: { type: String, default: '' },
  },
  { timestamps: true },
)

applicationSchema.index({ job: 1, student: 1 }, { unique: true })

applicationSchema.pre('save', function syncTimeline(next) {
  if (this.isNew || this.isModified('status') || !this.timeline?.length) {
    this.timeline = buildTimeline(this.status, this.appliedAt || new Date())
  }
  next()
})

export const Application = mongoose.model('Application', applicationSchema)
