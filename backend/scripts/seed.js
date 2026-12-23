import 'dotenv/config'
import mongoose from 'mongoose'
import Course from '../models/Course.js'
import Blog from '../models/Blog.js'
import User from '../models/User.js'
import Enrollment from '../models/Enrollment.js'
import { connectDB } from '../config/db.js'

const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const normalizeSections = (sections = []) =>
  sections.map((section) => ({
    ...section,
    items: (section.items || []).map((item) => ({
      ...item,
      title: item.title || item.label,
      label: item.label || item.title,
    })),
  }))

const countLessons = (sections = []) =>
  sections.reduce((total, section) => total + (section.items?.length || 0), 0)

const seed = async () => {
  await connectDB()

  const { default: courses } = await import('../data/courses.js')
  const { default: blogs } = await import('../data/blogs.js')

  await Promise.all([
    Course.deleteMany({}),
    Blog.deleteMany({}),
    Enrollment.deleteMany({}),
    User.deleteMany({}),
  ])

  await User.create({
    name: 'Demo Student',
    email: 'student@knowledgepulse.com',
    password: 'password123',
    role: 'student',
    avatar:
      "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A3D3D%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EDS%3C/text%3E%3C/svg%3E",
  })

  const instructor = await User.create({
    name: 'Demo Instructor',
    email: 'instructor@knowledgepulse.com',
    password: 'password123',
    role: 'instructor',
    avatar:
      "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3EDI%3C/text%3E%3C/svg%3E",
  })

  const student = await User.create({
    name: 'Salman',
    email: 'salman@knowledgepulse.com',
    password: 'password123',
    role: 'student',
    avatar:
      "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23063B3B%27/%3E%3Ctext x=%2750%27 y=%2750%27 font-family=%27Arial,Helvetica,sans-serif%27 font-size=%2740%27 fill=%27%23ffffff%27 text-anchor=%27middle%27 dominant-baseline=%27central%27%3ES%3C/text%3E%3C/svg%3E",
  })

  const courseDocs = await Course.insertMany(
    courses.map((c) => {
      const sections = normalizeSections(c.sections)

      return {
        owner: instructor._id,
        legacyId: c.id,
        title: c.title,
        description: c.description,
        image: c.image,
        instructor: c.instructor,
        duration: c.duration,
        modules: c.modules,
        rating: c.rating,
        reviews: c.reviews,
        price: c.price,
        whatYouLearn: c.whatYouLearn,
        materialIncludes: c.materialIncludes,
        requirements: c.requirements,
        tags: c.tags,
        audience: c.audience,
        sections,
        totalLessons: countLessons(sections),
      }
    })
  )

  await Blog.insertMany(
    blogs.map((b) => ({
      legacyId: b.id,
      title: b.title,
      slug: slugify(b.title),
      category: b.category,
      image: b.image,
      date: b.date,
      summary: b.summary,
      content: b.content,
    }))
  )

  await Enrollment.insertMany([
    { user: student._id, course: courseDocs[0]._id, currentLesson: 1, totalLessons: courseDocs[0].totalLessons, progress: 50 },
    { user: student._id, course: courseDocs[1]._id, currentLesson: 0, totalLessons: courseDocs[1].totalLessons, progress: 0 },
    { user: student._id, course: courseDocs[2]._id, currentLesson: 0, totalLessons: courseDocs[2].totalLessons, progress: 0 },
  ])

  console.log('Seed complete')
  console.log('Login: salman@knowledgepulse.com / password123')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
