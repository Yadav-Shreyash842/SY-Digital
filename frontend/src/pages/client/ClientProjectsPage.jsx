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
    <div className="space-y-8">
      <PageHeader
        title="My Projects"
        description="Track progress, milestones, and delivery status across your active engagements."
        theme="light"
        action={
          <Link
            to="/client/request-project"
            className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15423B]"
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
        className="rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F5EC] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#15423B]">
              <Sparkles className="h-4 w-4 text-[#15423B]" strokeWidth={1.75} />
              Project overview
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#4B5563]">
              View a consolidated status snapshot for every project, with delivery timelines and milestone sequencing.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm font-medium text-[#111827]">
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: 'easeInOut' }}
        className="rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">Projects dashboard</h2>
            <p className="mt-1.5 text-sm text-[#6B7280]">Filter active workstreams and see delivery status at a glance.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab
                    ? 'bg-[#15423B] text-white'
                    : 'border border-[#E4E8E6] bg-[#F6F7F5] text-[#4B5563] hover:bg-[#EAEEEC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {filteredProjects.length === 0 ? (
            <div className="rounded-[20px] border border-[#E4E8E6] bg-[#F6F7F5] p-12 text-center">
              <p className="text-[#6B7280]">No projects found for this filter.</p>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div key={project._id} className="rounded-[20px] border border-[#E4E8E6] bg-[#F6F7F5] p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-[#111827]">{project.title}</h3>
                      <span className="rounded-full border border-[#E4E8E6] bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-[#4B5563]">{project.category}</span>
                    </div>
                    <p className="mt-3 text-sm text-[#4B5563] max-w-2xl">{project.shortDescription || project.description}</p>
                    {project.completionDate && (
                      <p className="mt-1 text-xs text-[#6B7280]">
                        Due {new Date(project.completionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    )}
                  </div>
                  <Badge variant={statusVariant[project.displayStatus]}>{project.displayStatus}</Badge>
                </div>

                {project.technologies?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-[#E4E8E6] bg-white px-3 py-1 text-xs font-medium text-[#4B5563]">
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
        className="rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FE] text-[#2563EB]">
            <Calendar strokeWidth={1.75} className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-[#111827]">Project summary</h3>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
            <p className="text-sm text-[#6B7280]">Total projects</p>
            <p className="mt-2 text-2xl font-bold text-[#111827]">{projects.length}</p>
          </div>
          <div className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
            <p className="text-sm text-[#6B7280]">Active</p>
            <p className="mt-2 text-2xl font-bold text-[#111827]">
              {normalizedProjects.filter((p) => p.displayStatus === 'Active').length}
            </p>
          </div>
          <div className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-4">
            <p className="text-sm text-[#6B7280]">Completed</p>
            <p className="mt-2 text-2xl font-bold text-[#111827]">
              {normalizedProjects.filter((p) => p.displayStatus === 'Completed').length}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
