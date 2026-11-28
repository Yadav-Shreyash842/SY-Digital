import { useState, useEffect, useMemo } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '../../ui/Modal'
import Input from '../../ui/Input'
import Textarea from '../../ui/Textarea'
import Select from '../../ui/Select'
import Button from '../../ui/Button'
import FileDropZone from '../../ui/FileDropZone'
import uploadService from '../../../services/upload.service'

const baseCategoryOptions = [
  { value: 'Enterprise Web Platform', label: 'Enterprise Web Platform' },
  { value: 'Full-Stack Real-Time App', label: 'Full-Stack Real-Time App' },
  { value: 'Web App', label: 'Web App' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'SaaS Platform', label: 'SaaS Platform' },
  { value: 'E-Commerce', label: 'E-Commerce' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Mobile App', label: 'Mobile App' },
  { value: 'Branding', label: 'Branding' },
  { value: 'Campaign', label: 'Campaign' },
]

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
]

const buildInitialState = (data) => {
  if (!data) {
    return {
      title: '',
      tagline: '',
      category: 'Web App',
      clientName: '',
      role: '',
      shortDescription: '',
      description: '',
      challenge: '',
      solution: '',
      technologies: '',
      highlightsText: '',
      features: [],
      metrics: [],
      archFrontend: '',
      archBackend: '',
      archModules: '',
      images: [],
      liveUrl: '',
      completionDate: '',
      isFeatured: false,
      isMainFeatured: false,
      featuredOrder: 99,
      status: 'published',
    }
  }

  return {
    title: data.title || '',
    tagline: data.tagline || '',
    category: data.category || 'Web App',
    clientName: data.clientName || '',
    role: data.role || '',
    shortDescription: data.shortDescription || '',
    description: data.description || '',
    challenge: data.challenge || '',
    solution: data.solution || '',
    technologies: Array.isArray(data.technologies) ? data.technologies.join(', ') : '',
    highlightsText: Array.isArray(data.highlights) ? data.highlights.join('\n') : '',
    features: Array.isArray(data.features)
      ? data.features.map((f) => ({
          category: f?.category || 'Core',
          title: f?.title || '',
          description: f?.description || '',
        }))
      : [],
    metrics: Array.isArray(data.metrics)
      ? data.metrics.map((m) => ({
          label: m?.label || '',
          value: m?.value || '',
        }))
      : [],
    archFrontend: Array.isArray(data.architecture?.frontend) ? data.architecture.frontend.join(', ') : '',
    archBackend: Array.isArray(data.architecture?.backend) ? data.architecture.backend.join(', ') : '',
    archModules: Array.isArray(data.architecture?.modules) ? data.architecture.modules.join('\n') : '',
    images: Array.isArray(data.images) ? data.images : [],
    liveUrl: data.liveUrl || '',
    completionDate: data.completionDate
      ? new Date(data.completionDate).toISOString().split('T')[0]
      : '',
    isFeatured: Boolean(data.isFeatured),
    isMainFeatured: Boolean(data.isMainFeatured),
    featuredOrder: Number.isFinite(Number(data.featuredOrder)) ? Number(data.featuredOrder) : 99,
    status: data.status || 'draft',
  }
}

const parseList = (str = '', splitByLine = false) =>
  String(str)
    .split(splitByLine ? /\r?\n|,/ : ',')
    .map((item) => item.trim())
    .filter(Boolean)

function ToggleSwitch({ checked, onChange, label, hint }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-[#F8FAF9] px-4 py-3">
      <div>
        <span className="block text-sm font-semibold text-[#111827]">{label}</span>
        {hint && <span className="block text-xs text-text-muted">{hint}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[#15423B]' : 'bg-[#D1D5DB]'
        }`}
      >
        <span
          className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-4' : ''
          }`}
        />
      </button>
    </label>
  )
}

export default function ProjectFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) {
  const isEdit = !!initialData?._id

  const [formData, setFormData] = useState(() => buildInitialState(initialData))
  const [imageItems, setImageItems] = useState(() =>
    (initialData?.images || [])
      .filter((img) => img?.url)
      .map((img) => ({ type: 'existing', url: img.url, publicId: img.publicId || '' }))
  )
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!isOpen) return
    setFormData(buildInitialState(initialData))
    setImageItems(
      (initialData?.images || [])
        .filter((img) => img?.url)
        .map((img) => ({ type: 'existing', url: img.url, publicId: img.publicId || '' }))
    )
    setErrors({})
  }, [isOpen, initialData])

  const categoryOptions = useMemo(() => {
    const current = formData.category?.trim()
    if (!current || baseCategoryOptions.some((o) => o.value === current)) {
      return baseCategoryOptions
    }
    return [{ value: current, label: current }, ...baseCategoryOptions]
  }, [formData.category])

  const validate = () => {
    const e = {}
    const title = formData.title?.trim() || ''
    const shortDesc = formData.shortDescription?.trim() || ''
    const desc = formData.description?.trim() || ''
    const category = formData.category?.trim() || ''

    if (!title) {
      e.title = 'Project title is required'
    } else if (title.length < 3 || title.length > 120) {
      e.title = 'Project title must be between 3 and 120 characters'
    }

    if (shortDesc.length > 250) {
      e.shortDescription = 'Short description cannot exceed 250 characters'
    }

    if (!desc) {
      e.description = 'Description is required'
    }

    if (!category) {
      e.category = 'Category is required'
    } else if (category.length > 50) {
      e.category = 'Category cannot exceed 50 characters'
    }

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const buildPayload = (uploadedImages) => {
    const cleanDesc = formData.description?.trim() || ''
    const rawShort = formData.shortDescription?.trim() || ''
    const shortDescription =
      rawShort ||
      (cleanDesc.length <= 250 ? cleanDesc : `${cleanDesc.slice(0, 247).trimEnd()}...`)

    return {
      title: formData.title?.trim() || '',
      tagline: formData.tagline?.trim() || '',
      shortDescription,
      description: cleanDesc,
      challenge: formData.challenge?.trim() || '',
      solution: formData.solution?.trim() || '',
      category: formData.category?.trim() || 'Web App',
      clientName: formData.clientName?.trim() || '',
      role: formData.role?.trim() || '',
      technologies: parseList(formData.technologies),
      highlights: formData.highlightsText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      features: formData.features
        .map((f) => ({
          category: (f.category || 'Core').trim(),
          title: (f.title || '').trim(),
          description: (f.description || '').trim(),
        }))
        .filter((f) => f.title),
      metrics: formData.metrics
        .map((m) => ({
          label: (m.label || '').trim(),
          value: (m.value || '').trim(),
        }))
        .filter((m) => m.label && m.value),
      architecture: {
        frontend: parseList(formData.archFrontend),
        backend: parseList(formData.archBackend),
        modules: parseList(formData.archModules, true),
      },
      images: uploadedImages,
      liveUrl: formData.liveUrl?.trim() || '',
      completionDate: formData.completionDate || undefined,
      isFeatured: Boolean(formData.isFeatured),
      isMainFeatured: Boolean(formData.isMainFeatured),
      featuredOrder: Number.isFinite(Number(formData.featuredOrder)) ? Number(formData.featuredOrder) : 99,
      status: formData.status || 'draft',
    }
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      let resolvedImages = []
      if (imageItems.length > 0) {
        try {
          resolvedImages = await Promise.all(
            imageItems.map(async (item) => {
              if (item.type === 'existing') {
                return { publicId: item.publicId || '', url: item.url }
              }
              const res = await uploadService.uploadImage(item.file)
              const uploaded = res?.data || res
              return uploaded?.url
                ? { publicId: uploaded.publicId || '', url: uploaded.url }
                : null
            })
          )
          resolvedImages = resolvedImages.filter(Boolean)
        } catch (uploadErr) {
          toast.error(uploadErr?.response?.data?.message || 'Image upload failed')
          return
        }
      }

      const payload = buildPayload(resolvedImages)
      await onSubmit(payload)
      onClose()
    } catch (err) {
      const fieldErrors = err?.response?.data?.errors
      if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
        const mapped = {}
        fieldErrors.forEach((item) => {
          if (item?.field && item?.message) mapped[item.field] = item.message
        })
        if (Object.keys(mapped).length > 0) setErrors((prev) => ({ ...prev, ...mapped }))
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDrop = (file) => {
    if (!file) return
    setImageItems((prev) => [
      ...prev,
      { type: 'new', file, preview: URL.createObjectURL(file) },
    ])
  }

  const removeImage = (idx) => {
    setImageItems((prev) => prev.filter((_, i) => i !== idx))
  }

  const setAsCover = (idx) => {
    if (idx === 0) return
    setImageItems((prev) => {
      const selected = prev[idx]
      if (!selected) return prev
      return [selected, ...prev.filter((_, i) => i !== idx)]
    })
  }

  const set = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e?.target?.value ?? e }))

  const addFeature = () =>
    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, { category: 'Core', title: '', description: '' }],
    }))

  const updateFeature = (idx, key, val) =>
    setFormData((prev) => ({
      ...prev,
      features: prev.features.map((f, i) => (i === idx ? { ...f, [key]: val } : f)),
    }))

  const removeFeature = (idx) =>
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }))

  const addMetric = () =>
    setFormData((prev) => ({
      ...prev,
      metrics: [...prev.metrics, { label: '', value: '' }],
    }))

  const updateMetric = (idx, key, val) =>
    setFormData((prev) => ({
      ...prev,
      metrics: prev.metrics.map((m, i) => (i === idx ? { ...m, [key]: val } : m)),
    }))

  const removeMetric = (idx) =>
    setFormData((prev) => ({
      ...prev,
      metrics: prev.metrics.filter((_, i) => i !== idx),
    }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Project' : 'Add Project'} size="xl">
      <div className="space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Basic Details</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Title" value={formData.title} onChange={set('title')} error={errors.title} />
            <Select label="Category" options={categoryOptions} value={formData.category} onChange={set('category')} error={errors.category} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Tagline"
              value={formData.tagline}
              onChange={set('tagline')}
              placeholder="e.g. Real-Time Messaging & WebRTC Platform"
            />
            <Input
              label="Role"
              value={formData.role}
              onChange={set('role')}
              placeholder="e.g. Lead Full-Stack Developer"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Client / Organization" value={formData.clientName} onChange={set('clientName')} placeholder="e.g. Gujaratmitra" />
            <Input label="Live URL" value={formData.liveUrl} onChange={set('liveUrl')} placeholder="https://..." />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Select label="Status" options={statusOptions} value={formData.status} onChange={set('status')} />
            <Input label="Completion Date" type="date" value={formData.completionDate} onChange={set('completionDate')} />
          </div>
        </div>

        {/* Images */}
        <div className="space-y-3 border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Project Photos</h4>
            <span className="text-xs text-text-muted">First photo is used as the cover thumbnail</span>
          </div>
          <FileDropZone onFile={(file) => handleDrop(file)} accept={{ 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] }} multiple />
          {imageItems.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {imageItems.map((item, idx) => {
                const src = item.type === 'existing' ? item.url : item.preview
                return (
                  <div key={`${src}-${idx}`} className="relative overflow-hidden rounded-xl border border-border bg-[#F8FAF9]">
                    <img src={src} alt={`Project ${idx + 1}`} className="h-24 w-32 object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      title="Remove photo"
                      className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-danger text-white shadow-sm transition hover:opacity-90"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    {idx === 0 ? (
                      <span className="absolute bottom-1.5 left-1.5 rounded-md bg-[#15423B] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Cover
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setAsCover(idx)}
                        className="absolute bottom-1.5 left-1.5 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-black"
                      >
                        Set Cover
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Descriptions & Tech */}
        <div className="space-y-4 border-t border-border pt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Overview &amp; Stack</h4>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-text-muted">Auto-generated from Overview if left blank</span>
              <span className="text-xs text-text-muted">{(formData.shortDescription || '').length}/250</span>
            </div>
            <Textarea
              label="Short Description"
              value={formData.shortDescription}
              onChange={set('shortDescription')}
              error={errors.shortDescription}
              maxLength={250}
              rows={2}
            />
          </div>

          <Textarea
            label="Project Overview (Description)"
            value={formData.description}
            onChange={set('description')}
            error={errors.description}
            rows={4}
          />

          <Input
            label="Technologies (comma separated)"
            value={formData.technologies}
            onChange={set('technologies')}
            placeholder="React, Node.js, MongoDB, Tailwind CSS"
          />
        </div>

        {/* Case Study Details */}
        <div className="space-y-4 border-t border-border pt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Case Study &amp; Resume Details</h4>

          <Textarea
            label="Key Highlights & Impact (one bullet per line)"
            value={formData.highlightsText}
            onChange={set('highlightsText')}
            placeholder={"Built high-availability regional publishing platform\nReduced page load time across desktop & mobile"}
            rows={3}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <Textarea
              label="The Challenge"
              value={formData.challenge}
              onChange={set('challenge')}
              placeholder="What problem or scale challenge did this solve?"
              rows={3}
            />
            <Textarea
              label="The Solution"
              value={formData.solution}
              onChange={set('solution')}
              placeholder="How was the architecture & product engineered?"
              rows={3}
            />
          </div>

          {/* Core Features */}
          <div className="space-y-3 rounded-2xl border border-border bg-[#F8FAF9] p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#111827]">Core Features</span>
              <Button type="button" variant="outline" className="!h-8 !px-3 !text-xs" onClick={addFeature}>
                <Plus className="h-3.5 w-3.5" />
                Add Feature
              </Button>
            </div>
            {formData.features.length === 0 ? (
              <p className="text-xs text-text-muted">No core features added yet. Click &quot;Add Feature&quot; to add feature cards.</p>
            ) : (
              <div className="space-y-2.5">
                {formData.features.map((feat, idx) => (
                  <div key={idx} className="grid gap-2 rounded-xl border border-border bg-white p-3 sm:grid-cols-[120px_1fr_1.4fr_auto] sm:items-center">
                    <input
                      type="text"
                      value={feat.category}
                      onChange={(e) => updateFeature(idx, 'category', e.target.value)}
                      placeholder="Category"
                      className="h-9 rounded-lg border border-border px-2.5 text-xs focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => updateFeature(idx, 'title', e.target.value)}
                      placeholder="Feature title"
                      className="h-9 rounded-lg border border-border px-2.5 text-xs font-medium focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      value={feat.description}
                      onChange={(e) => updateFeature(idx, 'description', e.target.value)}
                      placeholder="Short feature description"
                      className="h-9 rounded-lg border border-border px-2.5 text-xs focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeFeature(idx)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted hover:bg-danger/10 hover:text-danger"
                      title="Remove feature"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Architecture & Stack Breakdown */}
          <div className="space-y-3 rounded-2xl border border-border bg-[#F8FAF9] p-4">
            <span className="block text-sm font-semibold text-[#111827]">Architecture &amp; Stack Breakdown</span>
            <div className="grid gap-3 md:grid-cols-2">
              <Input
                label="Frontend (comma separated)"
                value={formData.archFrontend}
                onChange={set('archFrontend')}
                placeholder="React 19, Vite, Tailwind CSS"
              />
              <Input
                label="Backend (comma separated)"
                value={formData.archBackend}
                onChange={set('archBackend')}
                placeholder="Node.js, Express, MongoDB"
              />
            </div>
            <Textarea
              label="Endpoints & Modules (comma or line separated)"
              value={formData.archModules}
              onChange={set('archModules')}
              placeholder={"Live News Feed\nRegional Editions\nPOST /api/auth/login"}
              rows={2}
            />
          </div>

          {/* Metrics */}
          <div className="space-y-3 rounded-2xl border border-border bg-[#F8FAF9] p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#111827]">Quick Metrics / Highlights Bar</span>
              <Button type="button" variant="outline" className="!h-8 !px-3 !text-xs" onClick={addMetric}>
                <Plus className="h-3.5 w-3.5" />
                Add Metric
              </Button>
            </div>
            {formData.metrics.length === 0 ? (
              <p className="text-xs text-text-muted">Optional stats shown in the hero strip (e.g. Status: Live Production).</p>
            ) : (
              <div className="space-y-2">
                {formData.metrics.map((m, idx) => (
                  <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                      placeholder="Label (e.g. Status)"
                      className="h-9 rounded-lg border border-border bg-white px-3 text-xs focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                      placeholder="Value (e.g. Live Production)"
                      className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeMetric(idx)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted hover:bg-danger/10 hover:text-danger"
                      title="Remove metric"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Featured Settings */}
        <div className="space-y-3 border-t border-border pt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Featured Placement</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            <ToggleSwitch
              checked={formData.isFeatured}
              onChange={() => setFormData((prev) => ({ ...prev, isFeatured: !prev.isFeatured }))}
              label="Featured Project"
              hint="Show in Home page Featured section"
            />
            <ToggleSwitch
              checked={formData.isMainFeatured}
              onChange={() =>
                setFormData((prev) => ({
                  ...prev,
                  isMainFeatured: !prev.isMainFeatured,
                  isFeatured: !prev.isMainFeatured ? true : prev.isFeatured,
                }))
              }
              label="Main Featured"
              hint="Highlight as flagship card first in grid"
            />
          </div>
          <div className="max-w-[200px]">
            <Input
              label="Display Order (1 = first)"
              type="number"
              min={1}
              max={999}
              value={formData.featuredOrder}
              onChange={(e) => setFormData((prev) => ({ ...prev, featuredOrder: e.target.value }))}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-5">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" variant="primary" onClick={handleSubmit} loading={loading}>
            {isEdit ? 'Save Changes' : 'Create Project'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
