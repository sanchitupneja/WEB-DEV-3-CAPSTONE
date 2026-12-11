import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDb, disconnectDb } from '../config/db.js'
import { User } from '../models/User.js'
import { Company } from '../models/Company.js'
import { Job } from '../models/Job.js'
import { Application, buildTimeline } from '../models/Application.js'
import { Report } from '../models/Report.js'
import { SavedJob } from '../models/SavedJob.js'

dotenv.config()

const demoPassword = 'careerbridge123'

async function run() {
  await connectDb()

  const demoEmails = [
    'admin@careerbridge.example',
    'riya.menon@novalabs.example',
    'aarav.sharma@example.com',
  ]

  await Promise.all([
    Application.deleteMany({}),
    Report.deleteMany({}),
    SavedJob.deleteMany({}),
    Job.deleteMany({}),
    Company.deleteMany({ slug: { $in: ['novalabs', 'luminar', 'cloudnest'] } }),
    User.deleteMany({ email: { $in: demoEmails } }),
  ])

  const [admin, recruiter, student] = await User.create([
    {
      name: 'Nisha Kapoor',
      email: 'admin@careerbridge.example',
      password: demoPassword,
      role: 'admin',
      status: 'Active',
      verified: true,
      avatarColor: 'indigo',
      location: 'Bengaluru, India',
      headline: 'Platform Administrator',
    },
    {
      name: 'Riya Menon',
      email: 'riya.menon@novalabs.example',
      password: demoPassword,
      role: 'recruiter',
      status: 'Active',
      verified: true,
      avatarColor: 'violet',
      location: 'Bengaluru, India',
      phone: '+91 98111 22334',
      title: 'Talent Acquisition Lead',
      companyName: 'NovaLabs',
    },
    {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      password: demoPassword,
      role: 'student',
      status: 'Active',
      verified: true,
      avatarColor: 'indigo',
      location: 'Bengaluru, India',
      phone: '+91 98765 43210',
      headline: 'Final-year CS student · Frontend developer & product thinker',
      university: 'R.V. College of Engineering',
      degree: 'B.E. Computer Science',
      graduationYear: '2027',
      about:
        'Final-year Computer Science student who enjoys building thoughtful web products. I care about accessible interfaces, clean component systems and dependable software.',
      skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Node.js', 'SQL', 'Git', 'Figma'],
      links: {
        github: 'github.com/aarav-builds',
        linkedin: 'linkedin.com/in/aarav-sharma',
        portfolio: 'aarav.dev',
      },
      education: [
        { institution: 'R.V. College of Engineering', degree: 'B.E. Computer Science', period: '2023 – 2027', score: '8.7 / 10 CGPA' },
      ],
      experience: [
        { role: 'Frontend Developer Intern', company: 'Studio Kernel', period: 'Jun 2026 – Aug 2026', description: 'Built reusable React components and improved mobile layouts.' },
      ],
      projects: [
        { name: 'CampusConnect', stack: 'React · Node.js · MongoDB', description: 'Student event discovery platform with role-based dashboards.' },
      ],
      resumes: [{ name: 'Aarav_Sharma_Frontend.pdf', size: '284 KB', updatedAt: new Date('2026-11-28'), primary: true }],
    },
  ])

  const [novalabs, luminar, cloudnest] = await Company.create([
    {
      name: 'NovaLabs',
      slug: 'novalabs',
      initials: 'NL',
      color: 'indigo',
      tagline: 'Better care, designed around people.',
      industry: 'Health Technology',
      location: 'Bengaluru, India',
      size: '201–500 employees',
      founded: 2018,
      website: 'novalabs.example',
      about: 'NovaLabs builds patient-first digital health products used by clinics and care teams across India.',
      mission: 'Make healthcare software feel calm, clear and human.',
      values: ['Patient first', 'Design with evidence', 'Small teams, big ownership'],
      benefits: ['Flexible hybrid work', 'Health cover for family', 'Learning stipend'],
      status: 'Verified',
      verified: true,
      owner: recruiter._id,
      members: [recruiter._id],
      rating: 4.6,
      reviews: 84,
    },
    {
      name: 'Luminar',
      slug: 'luminar',
      initials: 'LU',
      color: 'blue',
      tagline: 'Finance that moves at the speed of life.',
      industry: 'Fintech',
      location: 'Mumbai, India',
      size: '501–1,000 employees',
      founded: 2016,
      website: 'luminar.example',
      about: 'Luminar helps young professionals save, invest and borrow responsibly.',
      mission: 'Make everyday money decisions transparent and approachable.',
      values: ['Customer clarity', 'Build responsibly', 'Move with urgency'],
      benefits: ['Hybrid by design', 'ESOPs', 'Parental leave'],
      status: 'Verified',
      verified: true,
      rating: 4.4,
      reviews: 132,
    },
    {
      name: 'CloudNest',
      slug: 'cloudnest',
      initials: 'CN',
      color: 'cyan',
      tagline: 'Cloud operations without the chaos.',
      industry: 'Cloud Infrastructure',
      location: 'Hyderabad, India',
      size: '201–500 employees',
      founded: 2017,
      website: 'cloudnest.example',
      about: 'CloudNest helps engineering teams observe, secure and scale their cloud infrastructure.',
      mission: 'Give every engineering team confidence to ship quickly.',
      values: ['Engineer empathy', 'Boring reliability', 'Measure what matters'],
      benefits: ['Remote-first', 'Learning allowance', 'Latest equipment'],
      status: 'Verified',
      verified: true,
      rating: 4.5,
      reviews: 71,
    },
  ])

  recruiter.company = novalabs._id
  await recruiter.save()

  const jobs = await Job.create([
    {
      title: 'Full Stack Developer',
      company: novalabs._id,
      createdBy: recruiter._id,
      type: 'Full-time',
      workMode: 'Remote',
      location: 'Remote, India',
      salaryMin: 15,
      salaryMax: 22,
      salaryPeriod: 'year',
      salaryLabel: '₹15–22 LPA',
      experience: '1–3 years',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'REST APIs'],
      summary: 'Build patient-care products end to end with a cross-functional team.',
      description: 'NovaLabs is looking for a full stack developer to build features across patient and clinic products.',
      responsibilities: ['Build end-to-end features using React and Node.js.', 'Design clean APIs and data models.', 'Write tests and participate in reviews.'],
      eligibility: ['1–3 years of full stack development experience.', 'Strong React and Node.js knowledge.'],
      perks: ['Remote-friendly', 'Health cover', 'Learning stipend'],
      openings: 2,
      deadline: new Date('2026-12-27'),
      status: 'Active',
      featured: true,
      applicantsCount: 1,
      views: 1830,
    },
    {
      title: 'Product Design Intern',
      company: novalabs._id,
      createdBy: recruiter._id,
      type: 'Internship',
      workMode: 'Hybrid',
      location: 'Bengaluru, India',
      salaryMin: 25000,
      salaryMax: 30000,
      salaryPeriod: 'month',
      salaryLabel: '₹25,000 – ₹30,000 / month',
      experience: 'Fresher',
      skills: ['Figma', 'UI Design', 'User Research', 'Prototyping'],
      summary: 'Shape patient-facing healthcare experiences alongside senior designers.',
      description: 'Work with the care experience team on real product surfaces used by clinics across India.',
      responsibilities: ['Create wireframes and prototypes.', 'Support user interviews.', 'Contribute to the design system.'],
      eligibility: ['Final-year student or recent graduate in Design or related field.', 'Portfolio with end-to-end UI projects.'],
      perks: ['Paid internship', 'Mentorship', 'Hybrid schedule'],
      openings: 3,
      deadline: new Date('2026-12-28'),
      status: 'Active',
      featured: true,
      applicantsCount: 0,
      views: 1024,
    },
    {
      title: 'Frontend Developer',
      company: luminar._id,
      createdBy: admin._id,
      type: 'Full-time',
      workMode: 'Hybrid',
      location: 'Bengaluru, India',
      salaryMin: 12,
      salaryMax: 18,
      salaryPeriod: 'year',
      salaryLabel: '₹12–18 LPA',
      experience: '1–3 years',
      skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
      summary: 'Build fast, accessible customer experiences for a finance product.',
      description: 'Luminar is looking for a product-minded frontend developer to join our customer experience pod.',
      responsibilities: ['Build responsive interfaces with React.', 'Improve performance and accessibility.', 'Review code and shape standards.'],
      eligibility: ['1–3 years frontend experience.', 'Strong React and TypeScript fundamentals.'],
      perks: ['Hybrid work', 'ESOPs', 'Health cover'],
      openings: 2,
      deadline: new Date('2026-12-20'),
      status: 'Active',
      featured: true,
      applicantsCount: 0,
      views: 900,
    },
    {
      title: 'DevOps Intern',
      company: cloudnest._id,
      createdBy: admin._id,
      type: 'Internship',
      workMode: 'Remote',
      location: 'Hyderabad, India',
      salaryMin: 24000,
      salaryMax: 28000,
      salaryPeriod: 'month',
      salaryLabel: '₹24,000 – ₹28,000 / month',
      experience: 'Fresher',
      skills: ['Linux', 'Python', 'Git', 'Cloud'],
      summary: 'Get hands-on with cloud infrastructure and reliability engineering.',
      description: 'Support infrastructure automation and developer experience projects with the platform team.',
      responsibilities: ['Automate infrastructure tasks.', 'Improve runbooks.', 'Support monitoring reviews.'],
      eligibility: ['Final-year Engineering student.', 'Familiarity with Linux and Git.'],
      perks: ['Paid internship', 'Remote work', 'Mentorship'],
      openings: 2,
      deadline: new Date('2027-01-02'),
      status: 'Active',
      featured: false,
      applicantsCount: 0,
      views: 510,
    },
  ])

  const application = await Application.create({
    job: jobs[0]._id,
    student: student._id,
    company: novalabs._id,
    status: 'Interview',
    appliedAt: new Date('2026-11-22'),
    note: 'Your interview is scheduled for 10 Dec, 11:00 AM IST.',
    coverLetter: 'I enjoy building reliable product experiences and would love to contribute to NovaLabs.',
    resumeName: 'Aarav_Sharma_Frontend.pdf',
    timeline: buildTimeline('Interview', new Date('2026-11-22')),
    interview: { date: '2026-12-10', time: '11:00 AM', mode: 'Video call', interviewer: 'Riya Menon' },
  })

  await SavedJob.create({ student: student._id, job: jobs[2]._id })

  await Report.create({
    job: jobs[2]._id,
    listingTitle: jobs[2].title,
    company: luminar._id,
    companyName: luminar.name,
    reporter: student._id,
    reporterName: student.name,
    reporterEmail: student.email,
    reason: 'Salary range seems inaccurate',
    details: 'The displayed range may not reflect the budget shared during screening.',
    severity: 'Low',
    status: 'Open',
  })

  console.log('Seed complete.')
  console.log('Demo accounts:')
  console.log(`  Admin:     admin@careerbridge.example / ${demoPassword}`)
  console.log(`  Recruiter: riya.menon@novalabs.example / ${demoPassword}`)
  console.log(`  Student:   aarav.sharma@example.com / ${demoPassword}`)
  console.log(`Created: ${jobs.length} jobs, 1 application, 1 saved job, 1 report`)

  await disconnectDb()
}

run().catch(async (err) => {
  console.error('Seed failed:', err)
  await mongoose.disconnect().catch(() => {})
  process.exit(1)
})
