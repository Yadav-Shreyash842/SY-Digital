import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Sparkles, Loader2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/ui/PageHeader'
import Badge from '../../components/ui/Badge'
import useAuth from '../../hooks/useAuth'
import clientService from '../../services/client.service'
import toast from 'react-hot-toast'

const statusVariant = {
  'In Progress': 'blue',
  Active: 'blue',
  Completed: 'success',
  Draft: 'warning',
  'On Hold': 'warning',
}

const tabs = ['All', 'Active', 'Completed', 'In Progress', 'Draft']

export default function ClientProjectsPage() {
  const { user } = useAuth()

  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('All')

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await clientService.projects()
        setProjects(res?.data || [])
      } catch {
        toast.error('Failed to load projects')
      } finally {
        setLoading(false)
      }
    }

    if (user) fetchProjects()
  }, [user])

  const normalizedProjects = useMemo(
    () =>
      projects.map((p) => ({
        ...p,
        displayStatus:
          p.status === 'published'
            ? 'Active'
            : p.status === 'archived'
              ? 'Completed'
              : 'Draft',
      })),
    [projects]
  )

  const filteredProjects = useMemo(
    () => normalizedProjects.filter((p) => activeTab === 'All' || p.displayStatus === activeTab),
    [normalizedProjects, activeTab]
  )

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-5 sm:space-y-8">
      <PageHeader
        title="My Projects"
        description="Track progress, milestones, and delivery status across your active engagements."
        theme="light"
        className="mb-4 sm:mb-8"
        action={
          <Link
            to="/client/request-project"
            className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0F766E] sm:px-5 sm:py-3 sm:text-sm"
          >
            <Plus strokeWidth={1.75} className="h-4 w-4" />
            Request Project
          </Link>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F5EC] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E] sm:px-4 sm:py-2">
              <Sparkles className="h-3.5 w-3.5 text-[#0F766E] sm:h-4 sm:w-4" strokeWidth={1.75} />
              Project overview
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4B5563] sm:mt-4 sm:leading-7">
              View a consolidated status snapshot for every project, with delivery timelines and milestone sequencing.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-2 text-xs font-medium text-[#111827] sm:py-3 sm:text-sm">
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#111827] sm:text-2xl">Projects dashboard</h2>
            <p className="mt-1 text-xs text-[#6B7280] sm:mt-1.5 sm:text-sm">Filter active workstreams and see delivery status at a glance.</p>
          </div>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 sm:py-2 sm:text-sm ${
                  activeTab === tab
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-[#E4E8E6] bg-[#F6F7F5] text-[#4B5563] hover:bg-[#EAEEEC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-6">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-8 text-center sm:rounded-[20px] sm:p-12">
              <p className="text-sm text-[#6B7280]">No projects found for this filter.</p>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div key={project._id} className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-4 sm:rounded-[20px] sm:p-6">
                <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#111827] sm:text-xl">{project.title}</h3>
                      <span className="rounded-full border border-[#E4E8E6] bg-white px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#4B5563] sm:px-3 sm:py-1 sm:text-xs">{project.category}</span>
                    </div>
                    <p className="mt-2 text-xs text-[#4B5563] max-w-2xl sm:mt-3 sm:text-sm">{project.shortDescription || project.description}</p>
                    {project.completionDate && (
                      <p className="mt-1 text-xs text-[#6B7280]">
                        Due {new Date(project.completionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    )}
                  </div>
                  <div className="w-fit shrink-0">
                    <Badge variant={statusVariant[project.displayStatus]}>{project.displayStatus}</Badge>
                  </div>
                </div>

                {project.technologies?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-[#E4E8E6] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563] sm:px-3 sm:py-1 sm:text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F1FE] text-[#2563EB] sm:h-10 sm:w-10">
            <Calendar strokeWidth={1.75} className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <h3 className="text-base font-bold text-[#111827] sm:text-lg">Project summary</h3>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-6 sm:gap-4">
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3 sm:rounded-[18px] sm:p-4">
            <p className="text-xs text-[#6B7280] sm:text-sm">Total</p>
            <p className="mt-1 text-lg font-bold text-[#111827] sm:mt-2 sm:text-2xl">{projects.length}</p>
          </div>
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3 sm:rounded-[18px] sm:p-4">
            <p className="text-xs text-[#6B7280] sm:text-sm">Active</p>
            <p className="mt-1 text-lg font-bold text-[#111827] sm:mt-2 sm:text-2xl">
              {normalizedProjects.filter((p) => p.displayStatus === 'Active').length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3 sm:rounded-[18px] sm:p-4">
            <p className="text-xs text-[#6B7280] sm:text-sm">Completed</p>
            <p className="mt-1 text-lg font-bold text-[#111827] sm:mt-2 sm:text-2xl">
              {normalizedProjects.filter((p) => p.displayStatus === 'Completed').length}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
