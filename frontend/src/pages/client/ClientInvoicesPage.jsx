import { useState, useEffect, useMemo } from 'react'
import { FileText, Download, Loader2, Search } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader'
import Badge from '../../components/ui/Badge'
import Table from '../../components/ui/Table'
import useAuth from '../../hooks/useAuth'
import clientService from '../../services/client.service'
import toast from 'react-hot-toast'

export default function ClientInvoicesPage() {
  const { user } = useAuth()
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await clientService.payments()
        setPayments(res?.data || [])
      } catch {
        toast.error('Failed to load invoices')
      } finally {
        setLoading(false)
      }
    }

    if (user) fetchPayments()
  }, [user])

  const filtered = useMemo(
    () =>
      payments.filter(
        (p) =>
          p.clientName?.toLowerCase().includes(search.toLowerCase()) ||
          p.paymentStatus?.toLowerCase().includes(search.toLowerCase()) ||
          p.paymentMethod?.toLowerCase().includes(search.toLowerCase())
      ),
    [payments, search]
  )

  const totalPaid = useMemo(
    () =>
      payments
        .filter((p) => p.paymentStatus === 'paid')
        .reduce((sum, p) => sum + (p.amount || 0), 0),
    [payments]
  )

  const totalPending = useMemo(
    () =>
      payments
        .filter((p) => p.paymentStatus === 'pending')
        .reduce((sum, p) => sum + (p.amount || 0), 0),
    [payments]
  )

  const [downloadingId, setDownloadingId] = useState(null)

  const downloadInvoice = async (row) => {
    if (downloadingId) return
    setDownloadingId(row._id || row.id)
    try {
      const { default: jsPDF } = await import('jspdf')
      const { default: autoTable } = await import('jspdf-autotable')

      const doc = new jsPDF()
      const currency = row.currency || 'INR'
      const date = row.paidAt || row.createdAt
        ? new Date(row.paidAt || row.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '—'

      doc.setFontSize(20)
      doc.text('Invoice', 14, 22)
      doc.setFontSize(10)
      doc.setTextColor(100)
      doc.text(`Invoice for ${row.clientName || 'Client'}`, 14, 30)
      doc.text(`Date: ${date}`, 14, 36)
      doc.text(`Status: ${row.paymentStatus || 'N/A'}`, 14, 42)

      autoTable(doc, {
        startY: 50,
        head: [['Description', 'Details']],
        body: [
          ['Client', row.clientName || '—'],
          ['Amount', `${currency} ${Number(row.amount || 0).toLocaleString()}`],
          ['Payment Method', row.paymentMethod?.replace('-', ' ') || '—'],
          ['Transaction ID', row.transactionId || '—'],
          ['Status', row.paymentStatus || '—'],
        ],
        styles: { fontSize: 10, cellPadding: 3 },
        headStyles: { fillColor: [21, 66, 59] },
        alternateRowStyles: { fillColor: [245, 245, 245] },
      })

      doc.save(`invoice-${row.transactionId || row._id || row.id || 'receipt'}.pdf`)
      toast.success('Invoice downloaded')
    } catch {
      toast.error('Failed to generate invoice')
    } finally {
      setDownloadingId(null)
    }
  }

  const columns = [
    {
      key: 'clientName',
      label: 'Client',
      render: (row) => <span className="font-medium text-[#111827]">{row.clientName}</span>,
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => (
        <span className="text-[#111827] font-semibold">
          {row.currency || 'INR'} {row.amount?.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'paymentStatus',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.paymentStatus === 'paid' ? 'success' : row.paymentStatus === 'failed' ? 'danger' : 'warning'}>
          {row.paymentStatus}
        </Badge>
      ),
    },
    {
      key: 'paymentMethod',
      label: 'Method',
      render: (row) => <span className="text-[#4B5563] capitalize">{row.paymentMethod?.replace('-', ' ')}</span>,
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => (
        <span className="text-[#6B7280]">
          {row.paidAt
            ? new Date(row.paidAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : row.createdAt
              ? new Date(row.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              : '—'}
        </span>
      ),
    },
    {
      key: 'action',
      label: '',
      render: (row) => (
        <button
          type="button"
          onClick={() => downloadInvoice(row)}
          disabled={!!downloadingId}
          className="rounded-lg p-2 text-[#4B5563] transition hover:bg-[#F1F4F2] hover:text-[#111827] disabled:opacity-50"
          aria-label="Download invoice"
        >
          {downloadingId === (row._id || row.id) ? (
            <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin text-primary" />
          ) : (
            <Download strokeWidth={1.75} className="h-4 w-4 text-[#4B5563]" />
          )}
        </button>
      ),
    },
  ]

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
        title="Invoices"
        description="Review invoice history, download receipts, and track payment status."
        theme="light"
        className="mb-4 sm:mb-8"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
        <div className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Total paid</p>
          <p className="mt-2 text-lg font-bold text-[#111827] sm:mt-3 sm:text-3xl">INR {totalPaid.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Pending</p>
          <p className="mt-2 text-lg font-bold text-[#111827] sm:mt-3 sm:text-3xl">INR {totalPending.toLocaleString()}</p>
        </div>
        <div className="col-span-2 rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:col-span-1 sm:rounded-[24px] sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] sm:text-xs sm:tracking-[0.18em]">Total invoices</p>
          <p className="mt-2 text-lg font-bold text-[#111827] sm:mt-3 sm:text-3xl">{payments.length}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E4E8E6] bg-white p-4 shadow-sm sm:rounded-[24px] sm:p-8">
        <div className="flex flex-col gap-3 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E]">Billing overview</p>
            <h2 className="mt-1.5 text-xl font-bold text-[#111827] sm:mt-2 sm:text-3xl">Payments at a glance</h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-3.5 py-2 text-xs font-medium text-[#111827] sm:gap-3 sm:px-4 sm:py-3 sm:text-sm">
            <FileText strokeWidth={1.75} className="h-4 w-4 text-[#0F766E]" />
            {filtered.length} invoice{filtered.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="mt-5 sm:mt-8">
          {/* Mobile Search & Stacked Card Index matching Admin */}
          <div className="space-y-3 md:hidden">
            <div className="relative">
              <Search strokeWidth={1.75} className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search invoices..."
                className="h-11 w-full rounded-input border border-[#E4E8E6] bg-[#F6F7F5] pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#E4E8E6] bg-[#F6F7F5] p-8 text-center">
                <p className="text-sm text-[#6B7280]">No invoices found.</p>
              </div>
            ) : (
              filtered.map((row) => {
                const rowKey = row._id || row.id
                const formattedDate = row.paidAt
                  ? new Date(row.paidAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                  : row.createdAt
                    ? new Date(row.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    : '—'
                return (
                  <div
                    key={rowKey}
                    className="rounded-[18px] border border-[#E4E8E6] bg-[#F6F7F5] p-3.5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#111827]">{row.clientName || 'Client'}</p>
                        <p className="mt-0.5 text-base font-bold text-[#111827]">
                          {row.currency || 'INR'} {row.amount?.toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadInvoice(row)}
                        disabled={!!downloadingId}
                        aria-label="Download invoice"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E4E8E6] bg-white text-[#4B5563] transition hover:text-[#0F766E] active:scale-95 disabled:opacity-50"
                      >
                        {downloadingId === rowKey ? (
                          <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin text-primary" />
                        ) : (
                          <Download strokeWidth={1.75} className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E8E6]/70 pt-2.5 text-xs">
                      <div className="flex items-center gap-2">
                        <Badge variant={row.paymentStatus === 'paid' ? 'success' : row.paymentStatus === 'failed' ? 'danger' : 'warning'}>
                          {row.paymentStatus}
                        </Badge>
                        {row.paymentMethod && (
                          <span className="capitalize text-[#4B5563]">{row.paymentMethod.replace('-', ' ')}</span>
                        )}
                      </div>
                      <span className="text-[#6B7280]">{formattedDate}</span>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            {filtered.length === 0 ? (
              <div className="rounded-[20px] border border-[#E4E8E6] bg-[#F6F7F5] p-12 text-center">
                <p className="text-[#6B7280]">No invoices found.</p>
              </div>
            ) : (
              <Table
                columns={columns}
                data={filtered}
                theme="light"
                searchable
                searchValue={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search invoices..."
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
