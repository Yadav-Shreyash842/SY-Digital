import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FolderKanban, Sparkles } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import clientService from '../../services/client.service'

const categoryOptions = [
  { value: 'Web Development', label: 'Web Development' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Mobile App', label: 'Mobile App' },
  { value: 'Digital Marketing', label: 'Digital Marketing' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Other', label: 'Other' },
]

export default function RequestProjectPage() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await clientService.requestProject(data)
      toast.success('Project request submitted! Our team will review it shortly.')
      reset()
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to submit request.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5 sm:space-y-8">
      <PageHeader
        title="Request a Project"
        description="Tell us about your vision and we'll get back to you with a plan."
        theme="light"
        className="mb-4 sm:mb-8"
      />

      <div className="grid gap-4 sm:gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4 sm:space-y-6">
          <div className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC] sm:h-12 sm:w-12 sm:rounded-2xl">
                <FolderKanban strokeWidth={1.75} className="h-5 w-5 text-[#0F766E] sm:h-6 sm:w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827] sm:text-base">How it works</p>
                <p className="mt-1 text-xs leading-5 text-[#4B5563] sm:text-sm sm:leading-6">Submit your project idea with as much detail as possible. Our team will review it and get back to you within 48 hours.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F1FE] sm:h-12 sm:w-12 sm:rounded-2xl">
                <Sparkles strokeWidth={1.75} className="h-5 w-5 text-[#2563EB] sm:h-6 sm:w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827] sm:text-base">What happens next?</p>
                <p className="mt-1 text-xs leading-5 text-[#4B5563] sm:text-sm sm:leading-6">Once approved, your request becomes an active project. You can track progress from your project dashboard.</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:space-y-5 sm:rounded-[24px] sm:p-8">
          <Input
            label="Project Title"
            placeholder="e.g. E-commerce Website Redesign"
            error={errors.title?.message}
            {...register('title', { required: 'Required', maxLength: { value: 120, message: 'Max 120 characters' } })}
          />
          <Select
            label="Category"
            placeholder="Select a category"
            options={categoryOptions}
            error={errors.category?.message}
            {...register('category', { required: 'Required' })}
          />
          <Textarea
            label="Description"
            placeholder="Describe your project goals, features, target audience, and any specific requirements..."
            rows={6}
            error={errors.description?.message}
            {...register('description', { required: 'Required' })}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Estimated Budget (optional)"
              type="number"
              placeholder="e.g. 50000"
              {...register('budget')}
            />
            <Input
              label="Timeline (optional)"
              placeholder="e.g. 2 months"
              {...register('timeline')}
            />
          </div>
          <Button type="submit" variant="primary" className="w-full" loading={loading}>
            Submit Request
          </Button>
        </form>
      </div>
    </div>
  )
}
