import mongoose from 'mongoose'

const reportSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    listingTitle: { type: String, default: '' },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    companyName: { type: String, default: '' },
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reporterName: { type: String, default: '' },
    reporterEmail: { type: String, default: '' },
    reason: { type: String, required: true },
    details: { type: String, default: '' },
    evidence: { type: String, default: '' },
    status: { type: String, enum: ['Open', 'In Review', 'Resolved'], default: 'Open' },
    severity: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    notes: { type: String, default: '' },
  },
  { timestamps: true },
)

export const Report = mongoose.model('Report', reportSchema)
