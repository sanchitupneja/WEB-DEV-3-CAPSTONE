import mongoose from 'mongoose'

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['Full-time', 'Internship', 'Part-time', 'Contract'], required: true },
    workMode: { type: String, enum: ['Remote', 'Hybrid', 'On-site'], required: true },
    location: { type: String, required: true },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    salaryPeriod: { type: String, enum: ['month', 'year'], default: 'year' },
    salaryLabel: { type: String, default: '' },
    experience: { type: String, default: 'Fresher' },
    skills: { type: [String], default: [] },
    summary: { type: String, default: '' },
    description: { type: String, default: '' },
    responsibilities: { type: [String], default: [] },
    eligibility: { type: [String], default: [] },
    perks: { type: [String], default: [] },
    openings: { type: Number, default: 1 },
    deadline: { type: Date },
    status: { type: String, enum: ['Active', 'Draft', 'Paused', 'Closed'], default: 'Active' },
    featured: { type: Boolean, default: false },
    applicantsCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
)

jobSchema.index({ title: 'text', summary: 'text', location: 'text', skills: 'text' })

export const Job = mongoose.model('Job', jobSchema)
