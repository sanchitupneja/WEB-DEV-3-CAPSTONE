import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const resumeSchema = new mongoose.Schema(
  {
    name: String,
    size: String,
    url: String,
    updatedAt: { type: Date, default: Date.now },
    primary: { type: Boolean, default: false },
  },
  { _id: true },
)

const educationSchema = new mongoose.Schema(
  {
    institution: String,
    degree: String,
    period: String,
    score: String,
  },
  { _id: true },
)

const experienceSchema = new mongoose.Schema(
  {
    role: String,
    company: String,
    period: String,
    description: String,
  },
  { _id: true },
)

const projectSchema = new mongoose.Schema(
  {
    name: String,
    stack: String,
    description: String,
  },
  { _id: true },
)

const certificationSchema = new mongoose.Schema(
  {
    name: String,
    year: String,
  },
  { _id: true },
)

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['student', 'recruiter', 'admin'], default: 'student' },
    status: { type: String, enum: ['Active', 'Pending', 'Suspended'], default: 'Active' },
    verified: { type: Boolean, default: false },
    avatarColor: { type: String, default: 'indigo' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    headline: { type: String, default: '' },
    about: { type: String, default: '' },
    university: { type: String, default: '' },
    degree: { type: String, default: '' },
    graduationYear: { type: String, default: '' },
    skills: { type: [String], default: [] },
    links: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      portfolio: { type: String, default: '' },
    },
    education: { type: [educationSchema], default: [] },
    experience: { type: [experienceSchema], default: [] },
    projects: { type: [projectSchema], default: [] },
    certifications: { type: [certificationSchema], default: [] },
    resumes: { type: [resumeSchema], default: [] },
    // Recruiter
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    companyName: { type: String, default: '' },
    title: { type: String, default: '' },
    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password)
}

userSchema.methods.toSafeObject = function toSafeObject() {
  const obj = this.toObject({ virtuals: true })
  delete obj.password
  return obj
}

export const User = mongoose.model('User', userSchema)
