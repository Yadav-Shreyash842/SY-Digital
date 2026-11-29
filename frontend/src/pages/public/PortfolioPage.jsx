import { useState, useEffect, useMemo } from 'react'
import { Search } from 'lucide-react'
import useSEO from '../../hooks/useSEO'
import PortfolioHero from '../../components/portfolio/PortfolioHero'
import PortfolioFilters from '../../components/portfolio/PortfolioFilters'
import PortfolioCard from '../../components/portfolio/PortfolioCard'
import Skeleton from '../../components/ui/Skeleton'
import CTA from '../../components/home/CTA'
import { projectService } from '../../services/project.service'

const ITEMS_PER_PAGE = 6

export default function PortfolioPage() {
  useSEO({
    title: 'Portfolio',
    description: 'Explore full-stack web platforms, custom business portals, SaaS apps, and UI/UX case studies built by SY Digital.',
    path: '/portfolio',
  })

  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Projects')
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await projectService.list({ status: 'published' })
        setProjects(res?.data?.projects || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load projects.')
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category).filter(Boolean))
    return ['All Projects', ...Array.from(cats).sort()]
  }, [projects])

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All Projects' || project.category === activeCategory
      if (!matchesCategory) return false
      if (!q) return true
      return (
        project.title?.toLowerCase().includes(q) ||
        project.category?.toLowerCase().includes(q) ||
        project.clientName?.toLowerCase().includes(q) ||
        project.shortDescription?.toLowerCase().includes(q) ||
        project.technologies?.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [projects, activeCategory, searchQuery])

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProjects.length

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const handleSearchChange = (val) => {
    setSearchQuery(val)
    setVisibleCount(ITEMS_PER_PAGE)
  }

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
  }

  return (
    <>
      <PortfolioHero />

      <section className="mx-auto w-full max-w-[1320px] px-3 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <PortfolioFilters
            searchValue={searchQuery}
            onSearchChange={handleSearchChange}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            categories={categories}
          />

          {/* Loading */}
          {loading ? (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-[24px] border border-[#E4E8E6] bg-white">
                  <Skeleton className="aspect-[4/3] rounded-none" />
                  <div className="space-y-3 p-6">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="py-20 text-center">
              <p className="text-lg text-text-secondary">{error}</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[#E4E8E6] bg-white shadow-sm">
                <Search strokeWidth={1.5} className="h-8 w-8 text-text-muted" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#111827]">No matching projects found</h3>
              <p className="mb-6 max-w-sm text-sm text-text-muted">
                Try clearing your search query or selecting a different category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('All Projects')
                  setVisibleCount(ITEMS_PER_PAGE)
                }}
                className="rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#15423B]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div
                className={`mt-6 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-8 ${
                  visibleProjects.length <= 2
                    ? 'lg:mx-auto lg:max-w-[920px] lg:grid-cols-2'
                    : 'lg:grid-cols-3'
                }`}
              >
                {visibleProjects.map((project, i) => (
                  <PortfolioCard key={project.slug} project={project} index={i} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-16 flex justify-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    className="rounded-full border border-[#E4E8E6] bg-white px-9 py-4 text-sm font-bold text-[#111827] shadow-sm transition-all duration-200 hover:border-[#15423B] hover:text-[#15423B]"
                  >
                    Load More Projects
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CTA />
    </>
  )
}
