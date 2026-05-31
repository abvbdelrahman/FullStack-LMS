import courses from './courses'

const myCourses = [
  {
    ...courses[0],
    currentLesson: 6,
    totalLessons: 20,
    progress: 30,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
  {
    ...courses[1],
    currentLesson: 10,
    totalLessons: 20,
    progress: 50,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
  {
    ...courses[2],
    currentLesson: 14,
    totalLessons: 20,
    progress: 70,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
  {
    ...courses[3],
    currentLesson: 18,
    totalLessons: 20,
    progress: 90,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
  {
    ...courses[4],
    currentLesson: 4,
    totalLessons: 20,
    progress: 20,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
  {
    ...courses[5],
    currentLesson: 12,
    totalLessons: 20,
    progress: 60,
    title: 'Google UX/UI Analytics',
    instructor: {
      name: 'Leslie Alexander',
      avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
      role: 'UX/UI designer',
    },
  },
]

export default myCourses
