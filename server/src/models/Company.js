import mongoose from 'mongoose'

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    initials: { type: String, default: '' },
    color: { type: String, default: 'indigo' },
    tagline: { type: String, default: '' },
    industry: { type: String, default: '' },
    location: { type: String, default: '' },
    size: { type: String, default: '' },
    founded: { type: Number },
    website: { type: String, default: '' },
    email: { type: String, default: '' },
    about: { type: String, default: '' },
    mission: { type: String, default: '' },
    values: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    status: { type: String, enum: ['Pending', 'Verified', 'Suspended'], default: 'Pending' },
    verified: { type: Boolean, default: false },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
  },
  { timestamps: true },
)

companySchema.virtual('openRoles', {
  ref: 'Job',
  localField: '_id',
  foreignField: 'company',
  count: true,
  match: { status: 'Active' },
})

companySchema.set('toJSON', { virtuals: true })
companySchema.set('toObject', { virtuals: true })

export const Company = mongoose.model('Company', companySchema)
