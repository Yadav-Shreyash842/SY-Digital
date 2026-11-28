import { useState, useEffect, useMemo } from 'react'
import { FileText, Download, Loader2 } from 'lucide-react'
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

      doc.save(`invoice-${row.transactionId || row._id || Date.now()}.pdf`)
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
    <div className="space-y-8">
      <PageHeader
        title="Invoices"
        description="Review invoice history, download receipts, and track payment status."
        theme="light"
      />

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Total paid</p>
          <p className="mt-3 text-3xl font-bold text-[#111827]">INR {totalPaid.toLocaleString()}</p>
        </div>
        <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Pending</p>
          <p className="mt-3 text-3xl font-bold text-[#111827]">INR {totalPending.toLocaleString()}</p>
        </div>
        <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">Total invoices</p>
          <p className="mt-3 text-3xl font-bold text-[#111827]">{payments.length}</p>
        </div>
      </div>

      <div className="rounded-[24px] border border-[#E4E8E6] bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15423B]">Billing overview</p>
            <h2 className="mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">Payments at a glance</h2>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-[#E4E8E6] bg-[#F6F7F5] px-4 py-3 text-sm font-medium text-[#111827]">
            <FileText strokeWidth={1.75} className="h-4 w-4 text-[#15423B]" />
            {filtered.length} invoice{filtered.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="mt-8">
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
  )
}
