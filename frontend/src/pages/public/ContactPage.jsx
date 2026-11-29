import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin } from 'lucide-react'
import useSEO from '../../hooks/useSEO'
import PageHero from '../../components/layout/PageHero'
import SectionContainer from '../../components/ui/SectionContainer'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { sendContactMessage } from '../../services/contact'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'yadavshreyash842@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 8320813073' },
  { icon: MapPin, label: 'Address', value: '104, 105 DK Nagar, Godadara, Surat, Gujarat' },
]

export default function ContactPage() {
  useSEO({
    title: 'Contact Us',
    description: 'Start a project or get a technical consultation. Contact SY Digital for web development, UI/UX design, and full-stack platforms.',
    path: '/contact',
  })

  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await sendContactMessage(data)
      toast.success('Message sent! We\'ll get back to you soon.')
      reset()
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Unable to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero
        title="Get In Touch"
        accent="In Touch"
        subtitle="Ready to start your next project? We'd love to hear from you."
      />
      <SectionContainer className="pt-4 sm:pt-8 md:pt-10">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="space-y-4 sm:space-y-6 lg:col-span-2">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3.5 rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:gap-4 sm:rounded-[24px] sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC] sm:h-12 sm:w-12 sm:rounded-2xl">
                  <Icon strokeWidth={1.75} className="h-5 w-5 text-[#0F766E] sm:h-6 sm:w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#6B7280] sm:text-sm">{label}</p>
                  <p className="break-words text-sm font-semibold text-[#111827] sm:text-base">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-[#E4E8E6] bg-white p-5 shadow-sm sm:space-y-5 sm:rounded-[24px] sm:p-8 lg:col-span-3">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="First Name" placeholder="John" error={errors.firstName?.message} {...register('firstName', { required: 'Required' })} />
              <Input label="Last Name" placeholder="Doe" error={errors.lastName?.message} {...register('lastName', { required: 'Required' })} />
            </div>
            <Input label="Email" type="email" placeholder="you@company.com" error={errors.email?.message} {...register('email', { required: 'Required' })} />
            <Input label="Subject" placeholder="How can we help?" error={errors.subject?.message} {...register('subject', { required: 'Required' })} />
            <Select
              label="Service Interest"
              options={[
                { value: 'web', label: 'Web Development' },
                { value: 'design', label: 'UI/UX Design' },
                { value: 'marketing', label: 'Digital Marketing' },
                { value: 'other', label: 'Other' },
              ]}
              {...register('service')}
            />
            <Textarea label="Message" placeholder="Tell us about your project..." error={errors.message?.message} {...register('message', { required: 'Required' })} />
            <Button type="submit" variant="primary" className="w-full" loading={loading}>Send Message</Button>
          </form>
        </div>
      </SectionContainer>
    </>
  )
}
