import { courses } from './courses'

// Course fees are intentionally not set here. No authoritative Yuvexa pricing
// has been supplied, so the portal shows "Fee on request" rather than inventing
// a number. Add confirmed fees before enabling real payments.
export const courseTracks = [
  {
    id: 'ai-data',
    label: 'AI & data',
    slugs: [
      'generative-ai-llm-engineering',
      'ai-engineering',
      'data-analytics-business-intelligence',
    ],
  },
  { id: 'security', label: 'Security', slugs: ['cybersecurity-ethical-hacking'] },
  {
    id: 'marketing',
    label: 'Marketing',
    slugs: ['ai-powered-digital-marketing-growth'],
  },
  { id: 'systems', label: 'Systems', slugs: ['embedded-systems'] },
]

export const portalCourses = courses.map((course) => ({
  ...course,
  feeInr: null,
  modules: course.topics.map((topic, index) => ({
    index,
    number: String(index + 1).padStart(2, '0'),
    topic,
  })),
}))

export const portalStats = portalCourses.reduce(
  (totals, course) => ({
    domains: totals.domains + 1,
    modules: totals.modules + course.modules.length,
    rolePaths: totals.rolePaths + course.roles.length,
    projects: totals.projects + (course.projects?.length ?? 0),
  }),
  { domains: 0, modules: 0, rolePaths: 0, projects: 0 },
)

export function getPortalCourse(slug) {
  return portalCourses.find((course) => course.slug === slug) ?? null
}

export function formatInr(amount) {
  if (typeof amount !== 'number') return 'Fee on request'

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getModuleAim(course, module) {
  return `Learn ${module.topic} well enough to use it in a project conversation—not just repeat the definition.`
}

export function getStudyNote(course, module) {
  return [
    `Define ${module.topic} in plain language before you collect tools or tutorials.`,
    `Place it against the rest of ${course.title}: what does it change, and what depends on it?`,
    'Write one example you could explain to a hiring manager without notes.',
  ]
}

export function getPracticeBrief(course, module) {
  return [
    `Write a five-line explainer of ${module.topic}.`,
    `Find one real product, workflow, or project where ${module.topic} matters. Note what it makes possible.`,
    'Turn the result into a small artifact for your proof file.',
  ]
}

export function getModuleProject(course, module) {
  if (course.projects?.length) {
    const project = course.projects[module.index % course.projects.length]
    return `Use this module inside a broader project: ${project}.`
  }

  return `Turn ${module.topic} into a small piece of proof—a build, teardown, or written explanation you can show.`
}
