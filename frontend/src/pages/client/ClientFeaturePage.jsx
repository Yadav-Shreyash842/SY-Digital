import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  Settings,
  ShieldCheck,
  Bell,
  Loader2,
  Save,
} from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import useAuth from '../../hooks/useAuth'
import authService from '../../services/auth.service'
import toast from 'react-hot-toast'

function ProfilePanel() {
  const { user, setUser } = useAuth()
  const [firstName, setFirstName] = useState(user?.firstName || '')
  const [lastName, setLastName] = useState(user?.lastName || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = await authService.updateProfile({ firstName, lastName, phone })
      if (updated) {
        setUser(updated)
        toast.success('Profile updated successfully')
      }
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC] text-[#0F766E] sm:h-9 sm:w-9">
                <User strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Account</span>
            </div>
            <p className="mt-2.5 text-lg font-bold capitalize text-[#111827] sm:mt-4 sm:text-2xl">{user?.role || 'Client'}</p>
          </div>
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E6F1FE] text-[#2563EB] sm:h-9 sm:w-9">
                <ShieldCheck strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Verified</span>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#111827] sm:mt-4 sm:text-2xl">{user?.isVerified ? 'Yes' : 'No'}</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:col-span-1 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDECE4] text-[#EA580C] sm:h-9 sm:w-9">
                <Bell strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Member since</span>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#111827] sm:mt-4 sm:text-2xl">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                : '—'}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: 'easeInOut' }}
        onSubmit={handleSave}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <h3 className="text-lg font-bold text-[#111827] sm:text-xl">Profile details</h3>
        <p className="mt-1 text-xs text-[#6B7280] sm:mt-1.5 sm:text-sm">Update your personal information.</p>

        <div className="mt-5 space-y-4 sm:mt-8 sm:space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-[#374151]">First name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="mt-2 w-full rounded-btn border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#374151]">Last name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="mt-2 w-full rounded-btn border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#374151]">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="mt-2 w-full rounded-btn border border-[#E4E8E6] bg-[#F1F4F2] px-4 py-3 text-sm text-[#6B7280] cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#374151]">Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="mt-2 w-full rounded-btn border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4 sm:mt-8">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-50 sm:w-auto"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save strokeWidth={1.75} className="h-4 w-4" />}
            Save changes
          </button>
        </div>
      </motion.form>
    </div>
  )
}

function SettingsPanel() {
  const { user, setUser } = useAuth()
  const prefs = user?.notificationPrefs || {}
  const [emailNotifications, setEmailNotifications] = useState(prefs.emailNotifications !== false)
  const [meetingReminders, setMeetingReminders] = useState(prefs.meetingReminders !== false)
  const [paymentAlerts, setPaymentAlerts] = useState(prefs.paymentAlerts !== false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const updated = await authService.updateProfile({
        notificationPrefs: {
          emailNotifications,
          meetingReminders,
          paymentAlerts,
        },
      })
      if (updated) {
        setUser(updated)
        toast.success('Preferences saved')
      }
    } catch {
      toast.error('Failed to save preferences')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E3F5EC] text-[#0F766E] sm:h-9 sm:w-9">
                <Settings strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Prefs</span>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#111827] sm:mt-4 sm:text-2xl">3 areas</p>
          </div>
          <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E6F1FE] text-[#2563EB] sm:h-9 sm:w-9">
                <ShieldCheck strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Security</span>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#111827] sm:mt-4 sm:text-2xl">Active</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 sm:col-span-1 sm:rounded-[20px] sm:p-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDECE4] text-[#EA580C] sm:h-9 sm:w-9">
                <Bell strokeWidth={1.75} className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Alerts</span>
            </div>
            <p className="mt-2.5 text-lg font-bold text-[#111827] sm:mt-4 sm:text-2xl">On</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05, ease: 'easeInOut' }}
        className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8"
      >
        <h3 className="text-lg font-bold text-[#111827] sm:text-xl">Notification preferences</h3>
        <p className="mt-1 text-xs text-[#6B7280] sm:mt-1.5 sm:text-sm">Choose how you want to receive updates.</p>

        <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-5">
          {[
            { label: 'Email notifications', desc: 'Receive updates and alerts via email', value: emailNotifications, onChange: setEmailNotifications },
            { label: 'Meeting reminders', desc: 'Get notified before upcoming meetings', value: meetingReminders, onChange: setMeetingReminders },
            { label: 'Payment alerts', desc: 'Receive notifications for pending payments', value: paymentAlerts, onChange: setPaymentAlerts },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-4 sm:rounded-[20px] sm:p-5">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111827] sm:text-base">{item.label}</p>
                <p className="mt-0.5 text-xs text-[#6B7280] sm:mt-1 sm:text-sm">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => item.onChange(!item.value)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                  item.value ? 'bg-[#0F766E]' : 'bg-[#D1D5DB]'
                }`}
              >
                <span
                  className={`mt-1 inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    item.value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 sm:mt-8">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-50 sm:w-auto"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save strokeWidth={1.75} className="h-4 w-4" />}
            Save preferences
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function ClientFeaturePage({ title, subtitle = 'This section is coming soon.', variant }) {
  return (
    <div className="space-y-5 sm:space-y-8">
      <PageHeader title={title} description={subtitle} theme="light" className="mb-4 sm:mb-8" />
      {variant === 'profile' ? <ProfilePanel /> : variant === 'settings' ? <SettingsPanel /> : (
        <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-12 text-center shadow-sm">
          <p className="text-[#6B7280]">This section is coming soon.</p>
        </div>
      )}
    </div>
  )
}
