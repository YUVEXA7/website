import { portalCourses } from '../data/portal'

export function getOwnedCourses(student) {
  if (!student) return []

  const owned = new Set(student.purchases.map((purchase) => purchase.slug))
  return portalCourses.filter((course) => owned.has(course.slug))
}

export function getCompletedSet(student, course) {
  const completed = student?.progress?.[course.slug]?.completed
  return new Set(Array.isArray(completed) ? completed : [])
}

export function getCourseProgress(student, course) {
  const completedSet = getCompletedSet(student, course)
  const completed = course.modules.filter((module) => completedSet.has(module.index)).length
  const total = course.modules.length
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0
  const nextModule =
    course.modules.find((module) => !completedSet.has(module.index)) ??
    course.modules[course.modules.length - 1] ??
    null

  return { completedSet, completed, total, percent, nextModule }
}

export function getStudioSummary(student) {
  const owned = getOwnedCourses(student)
  const summaries = owned.map((course) => ({
    course,
    progress: getCourseProgress(student, course),
  }))
  const totalModules = summaries.reduce((total, item) => total + item.progress.total, 0)
  const completedModules = summaries.reduce(
    (total, item) => total + item.progress.completed,
    0,
  )

  const active =
    summaries.find((item) => item.progress.completed < item.progress.total) ??
    summaries[0] ??
    null

  return {
    owned,
    summaries,
    active,
    totalModules,
    completedModules,
    percent:
      totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0,
  }
}
