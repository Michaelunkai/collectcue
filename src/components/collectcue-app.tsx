'use client';

import { CalendarPlus, ClipboardCopy, CreditCard, Download, FileText, Loader2, Mail, PhoneCall, Save, Send, ShieldCheck, Trash2, Upload } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { buildAccountingImportGuide, buildARHealthBrief, buildARKpiScorecard, buildAgingReport, buildAgingReportCsv, buildAssistantHandoffSop, buildBillingActivationChecklist, buildBuyerEvaluationBrief, buildBuyerTrustPilotTerms, buildCashForecast, buildCashForecastCsv, buildClientPaymentRequestHtml, buildClientPaymentStatusPage, buildClientRiskRegister, buildClientRiskRegisterCsv, buildClientStatementsHtml, buildCollectionPacket, buildCollectionsCallListCsv, buildCollectionsPlaybook, buildCollectionsPolicy, buildCollectionsRoadmapCsv, buildComplianceReview, buildCrmTaskCsv, buildDailyActionsPacket, buildDailyCollectionActions, buildDailyMailMergeCsv, buildDatabaseActivationPacket, buildDisputeLedger, buildEscalationMemo, buildFinalNoticeDemandLetter, buildFirstRunActionPlan, buildHandoffBundle, buildImportReadinessReport, buildInvoicePlan, buildLateFeeEstimate, buildManualPaidPilotPacket, buildOwnerDashboardHtml, buildOwnerWeeklyReport, buildPaymentActivationPacket, buildPaymentPlanSchedule, buildPaymentPlanScheduleCsv, buildPortfolioReminderCalendar, buildPromiseLedger, buildRecoveryValueReport, buildReminderCalendar, buildRoiProposal, buildSamplePortfolio, buildSettlementOffer, buildWeeklyReviewPacket, buildWorkspaceSnapshotJson, estimateRecoveryImpact, invoiceToCsvRow, parseInvoiceCsvRows, parseWorkspaceSnapshotJson, scoreARHealth, summarizeClientAccounts, summarizePortfolio, type InvoiceInput, type InvoicePlan, type PortfolioInvoice } from '@/src/lib/invoice';

const defaultInvoice: InvoiceInput = {
  clientName: 'Acme Operations',
  clientEmail: 'ap@acme.example',
  invoiceNumber: 'INV-1042',
  amount: 2400,
  currency: 'USD',
  dueDate: new Date(Date.now() - 9 * 86_400_000).toISOString().slice(0, 10),
  workDescription: 'June website maintenance and support',
  paymentLink: '',
  tone: 'firm'
};

type RuntimeStatus = {
  payment: {
    mode: 'stripe_checkout' | 'payment_link' | 'not_configured';
    canAcceptLivePayments: boolean;
    webhookConfigured: boolean;
  };
  database: {
    mode: 'supabase' | 'file';
    supabaseConfigured: boolean;
  };
};

type LeadExportRow = {
  email: string;
  businessType: string;
  invoiceVolume: string;
  collectionPain?: string;
  source?: string;
  createdAt?: string;
};

export function CollectCueApp() {
  const [invoice, setInvoice] = useState<InvoiceInput>(defaultInvoice);
  const [plan, setPlan] = useState<InvoicePlan>(() => buildInvoicePlan(defaultInvoice));
  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [copied, setCopied] = useState('');
  const [queuedInvoices, setQueuedInvoices] = useState<PortfolioInvoice[]>([]);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadBusinessType, setLeadBusinessType] = useState('agency');
  const [leadInvoiceVolume, setLeadInvoiceVolume] = useState('6-15 invoices/month');
  const [leadCollectionPain, setLeadCollectionPain] = useState('Clients pay late after the second reminder');
  const [leadStatus, setLeadStatus] = useState('');
  const [importCsvText, setImportCsvText] = useState('client_name,client_email,invoice_number,amount,currency,due_date,description\nNorthstar Dental,ap@northstar.example,INV-2026-41,2400,USD,2026-06-10,Monthly support');
  const [importStatus, setImportStatus] = useState('');
  const [snapshotText, setSnapshotText] = useState('');
  const [snapshotStatus, setSnapshotStatus] = useState('');
  const [promiseDate, setPromiseDate] = useState(() => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10));
  const [promiseNote, setPromiseNote] = useState('Client promised ACH payment after approval');
  const [disputeReason, setDisputeReason] = useState('Client says purchase order is missing');
  const [disputeOwner, setDisputeOwner] = useState('Operations');
  const [disputeNextStep, setDisputeNextStep] = useState('Send PO copy and revised invoice today');
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus | null>(null);

  useEffect(() => {
    const sharedInvoice = invoiceFromSearchParams(window.location.search);
    if (!sharedInvoice) return;
    setInvoice(sharedInvoice);
    setPlan(buildInvoicePlan(sharedInvoice));
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem('collectcue:invoice-queue');
    if (!stored) return;
    try {
      const parsed = JSON.parse(stored) as PortfolioInvoice[];
      if (Array.isArray(parsed)) setQueuedInvoices(parsed);
    } catch {
      window.localStorage.removeItem('collectcue:invoice-queue');
    }
  }, []);

  useEffect(() => {
    fetch('/api/status')
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data?.payment && data?.database) setRuntimeStatus(data);
      })
      .catch(() => setRuntimeStatus(null));
  }, []);

  const portfolioInvoices = useMemo<PortfolioInvoice[]>(() => {
    if (queuedInvoices.length) return queuedInvoices;
    return [{ ...invoice, id: 'preview', status: plan.overdueDays > 0 ? 'overdue' : 'sent' }];
  }, [invoice, plan.overdueDays, queuedInvoices]);
  const prioritizedPortfolioInvoices = useMemo(() => prioritizeInvoices(portfolioInvoices), [portfolioInvoices]);
  const dailyActions = useMemo(() => buildDailyCollectionActions(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const clientSummaries = useMemo(() => summarizeClientAccounts(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const clientRiskRegister = useMemo(() => buildClientRiskRegister(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);

  const portfolio = useMemo(() => summarizePortfolio(portfolioInvoices), [portfolioInvoices]);
  const recoveryImpact = useMemo(() => estimateRecoveryImpact(portfolio), [portfolio]);
  const arHealth = useMemo(() => scoreARHealth(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const arKpiScorecard = useMemo(() => buildARKpiScorecard(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const assistantHandoffSop = useMemo(() => buildAssistantHandoffSop(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const agingReport = useMemo(() => buildAgingReport(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const paymentPlanSchedule = useMemo(() => buildPaymentPlanSchedule(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const cashForecast = useMemo(() => buildCashForecast(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const escalationMemo = useMemo(() => buildEscalationMemo(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const collectionsPolicy = useMemo(() => buildCollectionsPolicy(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const complianceReview = useMemo(() => buildComplianceReview(prioritizedPortfolioInvoices), [prioritizedPortfolioInvoices]);
  const settlementOffer = useMemo(() => buildSettlementOffer(invoice), [invoice]);
  const lateFeeEstimate = useMemo(() => buildLateFeeEstimate(invoice), [invoice]);
  const money = useMemo(() => new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency || 'USD' }), [invoice.currency]);
  const totalOpen = money.format(portfolio.openTotal);
  const totalOverdue = money.format(portfolio.overdueTotal);
  const forecastExpectedThisMonth = cashForecast
    .filter((row) => row.confidence !== 'blocked' && row.expectedDate.slice(0, 7) === new Date().toISOString().slice(0, 7))
    .reduce((sum, row) => sum + row.amount, 0);
  const forecastBlocked = cashForecast.filter((row) => row.confidence === 'blocked').reduce((sum, row) => sum + row.amount, 0);
  const riskRegisterAtRiskClients = clientRiskRegister.filter((row) => row.highestRisk !== 'current' || row.missedPromises > 0 || row.openDisputes > 0).length;
  const riskRegisterDisputes = clientRiskRegister.reduce((sum, row) => sum + row.openDisputes, 0);
  const riskRegisterPromises = clientRiskRegister.reduce((sum, row) => sum + row.missedPromises, 0);
  const paymentPlanDepositTotal = paymentPlanSchedule.reduce((sum, row) => sum + row.depositAmount, 0);

  async function generatePlan() {
    setLoading(true);
    try {
      const response = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoice)
      });
      if (response.ok) {
        const data = await response.json();
        setPlan(data.plan);
      } else {
        setPlan(buildInvoicePlan(invoice));
      }
    } catch {
      setPlan(buildInvoicePlan(invoice));
    } finally {
      setLoading(false);
    }
  }

  async function startCheckout() {
    setCheckoutError('');
    const response = await fetch('/api/checkout', { method: 'POST' }).catch(() => null);
    if (!response) {
      routeUpgradeToLeadFallback('Checkout is not reachable in this deployment. Leave a work email below so this buyer can be contacted when billing is activated.');
      return;
    }
    const data = await response.json();
    if (!response.ok || !data.url) {
      routeUpgradeToLeadFallback('Live payments need Stripe env vars or STRIPE_PAYMENT_LINK_URL. Leave a work email below so this buyer can be contacted when billing is activated.');
      return;
    }
    window.location.href = data.url;
  }

  function routeUpgradeToLeadFallback(message: string) {
    setCheckoutError(message);
    setLeadStatus(message);
    window.setTimeout(() => {
      document.getElementById('paid-beta')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('lead-email')?.focus();
    }, 50);
  }

  function update<K extends keyof InvoiceInput>(key: K, value: InvoiceInput[K]) {
    setInvoice((current) => ({ ...current, [key]: value }));
  }

  async function copy(text: string, label: string) {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    window.setTimeout(() => setCopied(''), 1400);
  }

  function copySequence() {
    const sequence = plan.reminders
      .map((reminder) => [
        `${reminder.stage} - ${reminder.recommendedSendDate}`,
        reminder.subject,
        reminder.body
      ].join('\n\n'))
      .join('\n\n---\n\n');
    void copy(sequence, 'full sequence');
  }

  function exportCsv() {
    const csv = `client_name,client_email,invoice_number,amount,currency,due_date,overdue_days,risk,next_action\n${invoiceToCsvRow(invoice, plan)}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `collectcue-${invoice.invoiceNumber}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportCalendar() {
    const calendar = buildReminderCalendar(invoice, plan);
    const blob = new Blob([calendar], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `collectcue-${invoice.invoiceNumber}-reminders.ics`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportCollectionPacket() {
    downloadText(`collectcue-${invoice.invoiceNumber}-collection-packet.txt`, buildCollectionPacket(invoice, plan), 'text/plain');
  }

  function copyPlanLink() {
    const params = invoiceToSearchParams(invoice);
    void copy(`${window.location.origin}${window.location.pathname}?${params.toString()}`, 'plan link');
  }

  function exportQueueCsv() {
    const rows = [
      'client_name,client_email,invoice_number,amount,currency,due_date,status,overdue_days,risk,next_action',
      ...prioritizedPortfolioInvoices.map((item) => {
        const itemPlan = buildInvoicePlan(item);
        return [
          item.clientName,
          item.clientEmail,
          item.invoiceNumber,
          String(item.amount),
          item.currency,
          item.dueDate,
          item.status,
          String(itemPlan.overdueDays),
          itemPlan.risk,
          itemPlan.nextBestAction
        ].map(csvEscape).join(',');
      })
    ].join('\n');
    const blob = new Blob([rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'collectcue-collection-queue.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportQueueCalendar() {
    downloadText('collectcue-collection-queue.ics', buildPortfolioReminderCalendar(prioritizedPortfolioInvoices), 'text/calendar');
  }

  function exportDailyActions() {
    downloadText('collectcue-daily-actions.txt', buildDailyActionsPacket(dailyActions), 'text/plain');
  }

  function exportDailyMailMergeCsv() {
    downloadText('collectcue-daily-mail-merge.csv', buildDailyMailMergeCsv(dailyActions), 'text/csv');
  }

  function exportCallListCsv() {
    downloadText('collectcue-collections-call-list.csv', buildCollectionsCallListCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportCollectionsRoadmapCsv() {
    downloadText('collectcue-30-day-collections-roadmap.csv', buildCollectionsRoadmapCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportCrmTaskCsv() {
    downloadText('collectcue-crm-tasks.csv', buildCrmTaskCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportARHealthBrief() {
    downloadText('collectcue-ar-health-brief.txt', buildARHealthBrief(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportARKpiScorecard() {
    downloadText('collectcue-ar-kpi-scorecard.txt', arKpiScorecard.scorecardText, 'text/plain');
  }

  function exportAssistantHandoffSop() {
    downloadText('collectcue-assistant-handoff-sop.txt', assistantHandoffSop.sopText, 'text/plain');
  }

  function exportAgingReport() {
    downloadText('collectcue-aging-report.csv', buildAgingReportCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportPaymentPlanSchedule() {
    downloadText('collectcue-payment-plan-schedule.csv', buildPaymentPlanScheduleCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportOwnerReport() {
    downloadText('collectcue-owner-weekly-report.txt', buildOwnerWeeklyReport(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportWeeklyReviewPacket() {
    downloadText('collectcue-weekly-review-packet.txt', buildWeeklyReviewPacket(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportHandoffBundle() {
    downloadText('collectcue-handoff-bundle.txt', buildHandoffBundle(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportOwnerDashboard() {
    downloadText('collectcue-owner-dashboard.html', buildOwnerDashboardHtml(prioritizedPortfolioInvoices), 'text/html');
  }

  function exportEscalationMemo() {
    downloadText('collectcue-escalation-memo.txt', escalationMemo.message, 'text/plain');
  }

  function exportFinalNoticeDemandLetter() {
    downloadText('collectcue-final-notice-demand-letter.txt', buildFinalNoticeDemandLetter(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportCollectionsPolicy() {
    downloadText('collectcue-collections-policy.txt', collectionsPolicy.policyText, 'text/plain');
  }

  function exportComplianceReview() {
    downloadText('collectcue-compliance-review.txt', complianceReview.reviewText, 'text/plain');
  }

  function exportCashForecast() {
    downloadText('collectcue-cash-forecast.csv', buildCashForecastCsv(cashForecast), 'text/csv');
  }

  function exportSettlementOffer() {
    downloadText(`collectcue-${invoice.invoiceNumber}-settlement-offer.txt`, settlementOffer.message, 'text/plain');
  }

  function exportLateFeeEstimate() {
    downloadText(`collectcue-${invoice.invoiceNumber}-late-fee-estimate.txt`, lateFeeEstimate.message, 'text/plain');
  }

  function exportClientStatusPage() {
    downloadText(`collectcue-${invoice.invoiceNumber}-client-status.html`, buildClientPaymentStatusPage(invoice, plan), 'text/html');
  }

  function exportBillingChecklist() {
    downloadText('collectcue-billing-activation-checklist.txt', buildBillingActivationChecklist(window.location.origin), 'text/plain');
  }

  function exportPaymentActivationPacket() {
    downloadText('collectcue-payment-activation-packet.txt', buildPaymentActivationPacket(window.location.origin), 'text/plain');
  }

  function exportDatabaseActivationPacket() {
    downloadText('collectcue-database-activation-packet.txt', buildDatabaseActivationPacket(window.location.origin), 'text/plain');
  }

  async function exportManualPaidPilotPacket() {
    const leads = await loadLeadRows();
    downloadText('collectcue-manual-paid-pilot-invoice-packet.txt', buildManualPaidPilotPacket(leads), 'text/plain');
  }

  function exportBuyerTrustPilotTerms() {
    downloadText('collectcue-buyer-trust-pilot-terms.txt', buildBuyerTrustPilotTerms(window.location.origin), 'text/plain');
  }

  function exportRecoveryValueReport() {
    downloadText('collectcue-recovery-value-report.txt', buildRecoveryValueReport(portfolio), 'text/plain');
  }

  function exportRoiProposal() {
    downloadText('collectcue-roi-proposal.txt', buildRoiProposal(portfolio), 'text/plain');
  }

  function exportBuyerEvaluationBrief() {
    downloadText('collectcue-buyer-evaluation-brief.txt', buildBuyerEvaluationBrief(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportCollectionsPlaybook() {
    downloadText('collectcue-collections-playbook.txt', buildCollectionsPlaybook(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportFirstRunActionPlan() {
    downloadText('collectcue-first-15-minute-action-plan.txt', buildFirstRunActionPlan(prioritizedPortfolioInvoices), 'text/plain');
  }

  function copyDailyActions() {
    void copy(buildDailyActionsPacket(dailyActions), 'daily actions');
  }

  function copyPromiseLedger() {
    void copy(buildPromiseLedger(prioritizedPortfolioInvoices), 'promise ledger');
  }

  function exportPromiseLedger() {
    downloadText('collectcue-payment-promises.txt', buildPromiseLedger(prioritizedPortfolioInvoices), 'text/plain');
  }

  function copyDisputeLedger() {
    void copy(buildDisputeLedger(prioritizedPortfolioInvoices), 'dispute ledger');
  }

  function exportDisputeLedger() {
    downloadText('collectcue-disputes.txt', buildDisputeLedger(prioritizedPortfolioInvoices), 'text/plain');
  }

  function exportClientSummaryCsv() {
    const rows = [
      'client_name,client_email,invoice_count,open_total,overdue_total,highest_risk,next_action',
      ...clientSummaries.map((item) => [
        item.clientName,
        item.clientEmail,
        String(item.invoiceCount),
        String(item.openTotal),
        String(item.overdueTotal),
        item.highestRisk,
        item.nextBestAction
      ].map(csvEscape).join(','))
    ];
    downloadText('collectcue-client-summary.csv', rows.join('\n'), 'text/csv');
  }

  function exportClientRiskRegister() {
    downloadText('collectcue-client-risk-register.csv', buildClientRiskRegisterCsv(prioritizedPortfolioInvoices), 'text/csv');
  }

  function exportClientStatements() {
    downloadText('collectcue-client-statements.html', buildClientStatementsHtml(prioritizedPortfolioInvoices), 'text/html');
  }

  function exportClientPaymentRequest() {
    downloadText('collectcue-payment-request.html', buildClientPaymentRequestHtml(prioritizedPortfolioInvoices), 'text/html');
  }

  function downloadSampleCsv() {
    downloadText('collectcue-sample-invoices.csv', sampleInvoiceCsv(), 'text/csv');
  }

  function downloadImportGuide() {
    downloadText('collectcue-accounting-import-guide.txt', buildAccountingImportGuide(), 'text/plain');
  }

  function downloadImportReadinessReport() {
    downloadText('collectcue-import-readiness-report.txt', buildImportReadinessReport(importCsvText).reportText, 'text/plain');
  }

  function loadSamplePortfolio() {
    const demo = buildSamplePortfolio();
    setQueuedInvoices(demo);
    window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(demo));
    setInvoice(demo[0]);
    setPlan(buildInvoicePlan(demo[0]));
    setImportStatus('Loaded a 4-invoice demo portfolio with a final notice, missed promise, open dispute, and current invoice.');
  }

  function exportWorkspaceSnapshot() {
    const source = queuedInvoices.length ? queuedInvoices : portfolioInvoices;
    downloadText('collectcue-workspace-snapshot.json', buildWorkspaceSnapshotJson(source), 'application/json');
  }

  function restoreWorkspaceSnapshot() {
    const result = parseWorkspaceSnapshotJson(snapshotText);
    if (result.error || !result.invoices.length) {
      setSnapshotStatus(result.error || 'No valid invoices found in the snapshot.');
      return;
    }

    const next = result.invoices.slice(0, 100);
    setQueuedInvoices(next);
    window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
    setInvoice(next[0]);
    setPlan(buildInvoicePlan(next[0]));
    setSnapshotStatus(`Restored ${next.length} invoice${next.length === 1 ? '' : 's'}${result.skippedRows ? ` and skipped ${result.skippedRows}` : ''}.`);
  }

  function saveToQueue() {
    const freshPlan = buildInvoicePlan(invoice);
    setPlan(freshPlan);
    const saved: PortfolioInvoice = {
      ...invoice,
      id: `${invoice.invoiceNumber}-${Date.now()}`,
      status: freshPlan.overdueDays > 0 ? 'overdue' : 'sent'
    };
    setQueuedInvoices((current) => {
      const next = [saved, ...current.filter((item) => item.invoiceNumber !== invoice.invoiceNumber)].slice(0, 25);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
    setCopied('invoice to queue');
    window.setTimeout(() => setCopied(''), 1400);
  }

  function logPromise() {
    const freshPlan = buildInvoicePlan(invoice);
    const promise = {
      promisedDate: promiseDate,
      note: promiseNote,
      createdAt: new Date().toISOString()
    };
    const saved: PortfolioInvoice = {
      ...invoice,
      id: `${invoice.invoiceNumber}-${Date.now()}`,
      status: freshPlan.overdueDays > 0 ? 'overdue' : 'sent',
      promise
    };

    setQueuedInvoices((current) => {
      const exists = current.some((item) => item.invoiceNumber === invoice.invoiceNumber);
      const next = exists
        ? current.map((item) => item.invoiceNumber === invoice.invoiceNumber ? { ...item, promise } : item)
        : [saved, ...current].slice(0, 25);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
    setCopied('payment promise');
    window.setTimeout(() => setCopied(''), 1400);
  }

  function logDispute() {
    const freshPlan = buildInvoicePlan(invoice);
    const dispute = {
      reason: disputeReason,
      owner: disputeOwner,
      nextStep: disputeNextStep,
      createdAt: new Date().toISOString()
    };
    const saved: PortfolioInvoice = {
      ...invoice,
      id: `${invoice.invoiceNumber}-${Date.now()}`,
      status: freshPlan.overdueDays > 0 ? 'overdue' : 'sent',
      dispute
    };

    setQueuedInvoices((current) => {
      const exists = current.some((item) => item.invoiceNumber === invoice.invoiceNumber);
      const next = exists
        ? current.map((item) => item.invoiceNumber === invoice.invoiceNumber ? { ...item, dispute } : item)
        : [saved, ...current].slice(0, 25);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
    setCopied('invoice dispute');
    window.setTimeout(() => setCopied(''), 1400);
  }

  async function importQueueCsv() {
    const result = parseInvoiceCsvRows(importCsvText);
    if (!result.invoices.length) {
      setImportStatus('No valid invoices found. Include client_name, invoice_number, amount, and due_date.');
      return;
    }

    setQueuedInvoices((current) => {
      const invoiceNumbers = new Set(result.invoices.map((item) => item.invoiceNumber));
      const next = [...result.invoices, ...current.filter((item) => !invoiceNumbers.has(item.invoiceNumber))].slice(0, 50);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
    setInvoice(result.invoices[0]);
    setPlan(buildInvoicePlan(result.invoices[0]));
    setImportStatus(`Imported ${result.invoices.length} invoice${result.invoices.length === 1 ? '' : 's'}${result.skippedRows ? ` and skipped ${result.skippedRows}` : ''}.`);

    await fetch('/api/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ csv: importCsvText })
    }).catch(() => null);
  }

  function removeFromQueue(id: string) {
    setQueuedInvoices((current) => {
      const next = current.filter((item) => item.id !== id);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
  }

  function setQueueStatus(id: string, status: PortfolioInvoice['status']) {
    setQueuedInvoices((current) => {
      const next = current.map((item) => item.id === id ? { ...item, status } : item);
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
  }

  function clearPromise(id: string) {
    setQueuedInvoices((current) => {
      const next = current.map((item) => {
        if (item.id !== id) return item;
        const rest = { ...item };
        delete rest.promise;
        return rest;
      });
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
  }

  function clearDispute(id: string) {
    setQueuedInvoices((current) => {
      const next = current.map((item) => {
        if (item.id !== id) return item;
        const rest = { ...item };
        delete rest.dispute;
        return rest;
      });
      window.localStorage.setItem('collectcue:invoice-queue', JSON.stringify(next));
      return next;
    });
  }

  async function submitLead() {
    setLeadStatus('');
    const lead = {
      email: leadEmail,
      businessType: leadBusinessType,
      invoiceVolume: leadInvoiceVolume,
      collectionPain: leadCollectionPain,
      source: 'pricing-panel'
    };
    if (!lead.email.includes('@')) {
      setLeadStatus('Enter a valid work email.');
      return;
    }

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead)
      });
      if (!response.ok) throw new Error('Lead API unavailable');
      setLeadStatus('Saved. Use this as a purchase-intent lead when billing is activated.');
    } catch {
      const stored = window.localStorage.getItem('collectcue:purchase-intent');
      const leads = stored ? JSON.parse(stored) as typeof lead[] : [];
      window.localStorage.setItem('collectcue:purchase-intent', JSON.stringify([lead, ...leads.filter((item) => item.email !== lead.email)].slice(0, 100)));
      setLeadStatus('Saved locally. Export or contact this lead after billing is activated.');
    }
  }

  async function loadLeadRows(): Promise<LeadExportRow[]> {
    let leads: LeadExportRow[] = [];
    const response = await fetch('/api/leads').catch(() => null);
    if (response?.ok) {
      const data = await response.json().catch(() => null);
      if (Array.isArray(data?.leads)) leads = data.leads;
    }
    if (!leads.length) {
      const stored = window.localStorage.getItem('collectcue:purchase-intent');
      leads = stored ? JSON.parse(stored) as LeadExportRow[] : [];
    }
    if (!leads.length && leadEmail.includes('@')) {
      leads = [{
        email: leadEmail,
        businessType: leadBusinessType,
        invoiceVolume: leadInvoiceVolume,
        collectionPain: leadCollectionPain,
        source: 'unsaved-form',
        createdAt: new Date().toISOString()
      }];
    }
    return leads;
  }

  async function exportLeadCsv() {
    const leads = await loadLeadRows();
    const rows = [
      'email,business_type,invoice_volume,collection_pain,source,created_at',
      ...leads.map((lead) => [
        lead.email,
        lead.businessType,
        lead.invoiceVolume,
        lead.collectionPain || '',
        lead.source || '',
        lead.createdAt || ''
      ].map(csvEscape).join(','))
    ];
    downloadText('collectcue-purchase-intent-leads.csv', rows.join('\n'), 'text/csv');
  }

  async function exportLeadFollowUpPacket() {
    const leads = await loadLeadRows();
    const scored = leads.map((lead) => {
      const volumeScore = lead.invoiceVolume.includes('50+') ? 4 : lead.invoiceVolume.includes('16-50') ? 3 : lead.invoiceVolume.includes('6-15') ? 2 : 1;
      const painScore = /late|overdue|cash|paid|collection|reminder/i.test(lead.collectionPain || '') ? 2 : 1;
      const priority = volumeScore >= 3 || painScore >= 2 ? 'high' : volumeScore === 2 ? 'medium' : 'standard';
      const subject = 'CollectCue paid beta follow-up';
      const emailBody = [
        `Hi ${lead.email.split('@')[0]},`,
        '',
        `Thanks for checking out CollectCue. Based on your ${lead.invoiceVolume} workflow and the note "${lead.collectionPain || 'collections follow-up'}", the fastest next step is to import a small invoice sample and use the owner dashboard, CRM task CSV, and final notice export on the accounts that are already overdue.`,
        '',
        'If you want the paid beta, reply with the invoice tool you use and whether you want Stripe Payment Link billing or a manual first-month invoice while checkout is being activated.',
        '',
        'Best,',
        'CollectCue'
      ].join('\n');
      const callNote = `Ask about invoice tool, number of overdue accounts, current reminder process, and whether one recovered invoice would justify $15/month.`;
      return { ...lead, priority, subject, emailBody, callNote };
    });
    const lines = [
      'CollectCue paid-beta follow-up packet',
      `Generated: ${new Date().toISOString()}`,
      '',
      scored.length ? `Leads: ${scored.length}` : 'No saved leads found. Save a lead or enter a work email first.',
      '',
      ...scored.flatMap((lead, index) => [
        `${index + 1}. ${lead.email} - ${lead.priority} priority`,
        `Business type: ${lead.businessType}`,
        `Invoice volume: ${lead.invoiceVolume}`,
        `Pain: ${lead.collectionPain || 'not provided'}`,
        `Source: ${lead.source || 'unknown'}`,
        `Subject: ${lead.subject}`,
        'Email:',
        lead.emailBody,
        `Call note: ${lead.callNote}`,
        ''
      ])
    ];
    downloadText('collectcue-paid-beta-follow-up-packet.txt', lines.join('\n'), 'text/plain');
  }

  async function exportLeadSalesKit() {
    const leads = await loadLeadRows();
    const rows = leads.map((lead) => {
      const volumeScore = lead.invoiceVolume.includes('50+') ? 4 : lead.invoiceVolume.includes('16-50') ? 3 : lead.invoiceVolume.includes('6-15') ? 2 : 1;
      const painScore = /late|overdue|cash|paid|collection|reminder|follow-up|followup/i.test(lead.collectionPain || '') ? 2 : 1;
      const priority = volumeScore >= 3 || painScore >= 2 ? 'close-now' : volumeScore === 2 ? 'qualify' : 'nurture';
      const handle = lead.email.split('@')[0] || 'there';
      const replyEmail = [
        `Hi ${handle},`,
        '',
        `I saw your CollectCue request for ${lead.invoiceVolume}. If overdue invoices are creating "${lead.collectionPain || 'manual follow-up work'}", the fastest useful trial is to import 3-5 open invoices and send the owner weekly report plus one payment request page today.`,
        '',
        'The paid plan is $15/month. If it helps recover one invoice or prevents one missed follow-up, it should pay for itself quickly.',
        '',
        'Can I send you the live Payment Link as soon as checkout is active, or would a first-month invoice work better?'
      ].join('\n');
      return { ...lead, priority, replyEmail };
    });
    const lines = [
      'CollectCue lead sales kit',
      `Generated: ${new Date().toISOString()}`,
      '',
      rows.length ? `Qualified leads: ${rows.length}` : 'No saved leads found. Save a lead or enter a work email first.',
      '',
      'Close criteria',
      '- Has overdue invoices, missed reminders, or cash-flow pain.',
      '- Uses QuickBooks, Stripe, FreshBooks, Xero, Wave, or a spreadsheet for invoices.',
      '- Agrees that one recovered invoice or one avoided missed follow-up can justify $15/month.',
      '- Accepts either a Stripe Payment Link or first-month invoice once billing is active.',
      '',
      'Payment activation ask',
      'Send the Payment packet export to the owner and set NEXT_PUBLIC_APP_URL plus STRIPE_PAYMENT_LINK_URL before promising live checkout.',
      '',
      ...rows.flatMap((lead, index) => [
        `${index + 1}. ${lead.email} - ${lead.priority}`,
        `Business type: ${lead.businessType}`,
        `Invoice volume: ${lead.invoiceVolume}`,
        `Pain: ${lead.collectionPain || 'not provided'}`,
        'Reply email:',
        lead.replyEmail,
        'Call agenda:',
        '- What invoice tool exports their open invoices?',
        '- How many invoices are overdue right now?',
        '- Who sends reminders today, and how often are they missed?',
        '- Would the owner dashboard, payment request page, or CRM task CSV be the first paid workflow?',
        '- Should billing be Stripe Payment Link or a manual first-month invoice while checkout is activated?',
        'Objection handling:',
        '- Too small: start with the free workflow and upgrade only if one follow-up gets cash moving.',
        '- Already has accounting software: CollectCue turns exported invoice rows into action packets, scripts, and owner reports.',
        '- Checkout not live: capture intent now and send the live Payment Link after activation.',
        ''
      ])
    ];
    downloadText('collectcue-lead-sales-kit.txt', lines.join('\n'), 'text/plain');
  }

  return (
    <main>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-moss text-white"><FileText size={21} /></span>
            <div>
              <p className="text-lg font-semibold">CollectCue</p>
              <p className="text-sm text-slate">Invoice follow-up workspace for small businesses</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link className="text-sm font-semibold text-moss" href="/privacy">Privacy</Link>
            <Link className="text-sm font-semibold text-moss" href="/terms">Terms</Link>
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-moss px-4 py-3 font-semibold text-white" onClick={startCheckout}>
              <CreditCard size={18} /> Upgrade - $15/mo
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-5 md:grid-cols-4">
        <Metric label="Open queue" value={totalOpen} />
        <Metric label="Overdue total" value={totalOverdue} />
        <Metric label="Critical invoices" value={String(portfolio.criticalCount)} />
        <Metric label="Next follow-up" value={portfolio.nextFollowUpDate || 'Today'} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-10 lg:grid-cols-[420px_1fr]">
        <aside className="rounded-md border border-line bg-white p-4">
          <h1 className="text-2xl font-semibold">Build a collection plan</h1>
          <p className="mt-2 text-sm text-slate">Enter invoice details once. CollectCue creates a reminder sequence, call script, payment-plan offer, and export row.</p>
          <div className="mt-4 grid gap-3">
            <Field label="Client name" value={invoice.clientName} onChange={(value) => update('clientName', value)} />
            <Field label="Client email" value={invoice.clientEmail} onChange={(value) => update('clientEmail', value)} />
            <Field label="Invoice number" value={invoice.invoiceNumber} onChange={(value) => update('invoiceNumber', value)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Amount" type="number" value={String(invoice.amount)} onChange={(value) => update('amount', Number(value))} />
              <Field label="Currency" value={invoice.currency} onChange={(value) => update('currency', value.toUpperCase().slice(0, 3))} />
            </div>
            <Field label="Due date" type="date" value={invoice.dueDate} onChange={(value) => update('dueDate', value)} />
            <Field label="Payment link" value={invoice.paymentLink} onChange={(value) => update('paymentLink', value)} />
            <label className="text-sm font-semibold">
              Tone
              <select className="mt-1 w-full rounded-md border border-line px-3 py-2" value={invoice.tone} onChange={(event) => update('tone', event.target.value as InvoiceInput['tone'])}>
                <option value="friendly">Friendly</option>
                <option value="firm">Firm</option>
                <option value="executive">Executive</option>
                <option value="final">Final notice</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              Work description
              <textarea className="mt-1 min-h-24 w-full rounded-md border border-line px-3 py-2" value={invoice.workDescription} onChange={(event) => update('workDescription', event.target.value)} />
            </label>
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-moss px-4 py-3 font-semibold text-white" onClick={generatePlan} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />} Generate plan
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 font-semibold text-moss" onClick={exportCsv}>
              <Download size={18} /> Export CSV
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 font-semibold text-moss" onClick={exportCollectionPacket}>
              <FileText size={18} /> Export packet
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 font-semibold text-moss" onClick={copyPlanLink}>
              <ClipboardCopy size={18} /> Copy plan link
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-3 text-sm font-semibold text-moss" onClick={saveToQueue}>
                <Save size={17} /> Save
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-3 text-sm font-semibold text-moss" onClick={exportCalendar}>
                <CalendarPlus size={17} /> Calendar
              </button>
            </div>
            <section className="rounded-md border border-line bg-paper p-3">
              <h2 className="text-base font-semibold">Import invoice CSV</h2>
              <p className="mt-1 text-sm text-slate">Paste rows from QuickBooks, Stripe, or a spreadsheet to build the queue faster.</p>
              <textarea className="mt-3 min-h-28 w-full rounded-md border border-line px-3 py-2 text-sm" value={importCsvText} onChange={(event) => setImportCsvText(event.target.value)} />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={importQueueCsv}>
                  <Upload size={17} /> Import queue
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={downloadSampleCsv}>
                  <Download size={17} /> Sample CSV
                </button>
              </div>
              <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={downloadImportGuide}>
                <FileText size={17} /> Import guide
              </button>
              <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={downloadImportReadinessReport}>
                <FileText size={17} /> Import report
              </button>
              <button className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={loadSamplePortfolio}>
                <FileText size={17} /> Load demo portfolio
              </button>
              {importStatus ? <p className="mt-2 text-sm font-semibold text-moss">{importStatus}</p> : null}
            </section>
            <section className="rounded-md border border-line bg-paper p-3">
              <h2 className="text-base font-semibold">Workspace backup</h2>
              <p className="mt-1 text-sm text-slate">Export or restore the browser workspace when the production database is not configured.</p>
              <textarea className="mt-3 min-h-24 w-full rounded-md border border-line px-3 py-2 text-sm" placeholder="Paste a CollectCue workspace snapshot JSON file here" value={snapshotText} onChange={(event) => setSnapshotText(event.target.value)} />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={exportWorkspaceSnapshot}>
                  <Download size={17} /> Export backup
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={restoreWorkspaceSnapshot}>
                  <Upload size={17} /> Restore backup
                </button>
              </div>
              {snapshotStatus ? <p className="mt-2 text-sm font-semibold text-moss">{snapshotStatus}</p> : null}
            </section>
            <section className="rounded-md border border-line bg-paper p-3">
              <h2 className="text-base font-semibold">Payment promise tracker</h2>
              <p className="mt-1 text-sm text-slate">Log the date a client said they will pay and keep it with the invoice queue.</p>
              <Field label="Promised pay date" type="date" value={promiseDate} onChange={setPromiseDate} />
              <label className="text-sm font-semibold">
                Promise note
                <textarea className="mt-1 min-h-20 w-full rounded-md border border-line px-3 py-2 text-sm" value={promiseNote} onChange={(event) => setPromiseNote(event.target.value)} />
              </label>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={logPromise}>
                  <Save size={17} /> Log promise
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={copyPromiseLedger}>
                  <ClipboardCopy size={17} /> Copy promises
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={exportPromiseLedger}>
                  <Download size={17} /> Export promises
                </button>
              </div>
            </section>
            <section className="rounded-md border border-line bg-paper p-3">
              <h2 className="text-base font-semibold">Dispute blocker tracker</h2>
              <p className="mt-1 text-sm text-slate">Track why payment is blocked, who owns the fix, and the next resolution step.</p>
              <label className="text-sm font-semibold">
                Dispute reason
                <textarea className="mt-1 min-h-16 w-full rounded-md border border-line px-3 py-2 text-sm" value={disputeReason} onChange={(event) => setDisputeReason(event.target.value)} />
              </label>
              <Field label="Resolution owner" value={disputeOwner} onChange={setDisputeOwner} />
              <label className="text-sm font-semibold">
                Next resolution step
                <textarea className="mt-1 min-h-16 w-full rounded-md border border-line px-3 py-2 text-sm" value={disputeNextStep} onChange={(event) => setDisputeNextStep(event.target.value)} />
              </label>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={logDispute}>
                  <Save size={17} /> Log dispute
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={copyDisputeLedger}>
                  <ClipboardCopy size={17} /> Copy disputes
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-3 py-3 text-sm font-semibold text-moss" onClick={exportDisputeLedger}>
                  <Download size={17} /> Export disputes
                </button>
              </div>
            </section>
          </div>
        </aside>

        <div className="grid gap-4">
          <section className="rounded-md border border-line bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">Reminder sequence</h2>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {copied ? <span className="text-sm font-semibold text-moss">Copied {copied}</span> : null}
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={copySequence}>
                  <ClipboardCopy size={16} /> Copy sequence
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {plan.reminders.map((reminder) => (
                <article key={reminder.stage} className="rounded-md border border-line bg-paper p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-semibold">{reminder.stage} - {reminder.recommendedSendDate}</p>
                      <p className="mt-1 text-sm text-slate">{reminder.subject}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" href={mailtoHref(invoice.clientEmail, reminder.subject, reminder.body)}>
                        <Mail size={16} /> Email
                      </a>
                      <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={() => copy(`${reminder.subject}\n\n${reminder.body}`, reminder.stage)}>
                        <ClipboardCopy size={16} /> Copy
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate">{reminder.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <CopyCard icon={<PhoneCall size={18} />} title="Call script" body={plan.callScript} onCopy={() => copy(plan.callScript, 'call script')} />
            <CopyCard icon={<ShieldCheck size={18} />} title="Payment plan offer" body={plan.paymentPlan} onCopy={() => copy(plan.paymentPlan, 'payment plan')} />
          </section>

          <section className="rounded-md border border-line bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Settlement offer worksheet</h2>
                <p className="mt-1 text-sm text-slate">{settlementOffer.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={() => copy(settlementOffer.message, 'settlement offer')}>
                  <ClipboardCopy size={16} /> Copy offer
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportSettlementOffer}>
                  <Download size={16} /> Export offer
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportClientStatusPage}>
                  <FileText size={16} /> Client page
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-4">
              <Metric label="Deposit" value={money.format(settlementOffer.depositAmount)} />
              <Metric label="Remaining" value={money.format(settlementOffer.remainingBalance)} />
              <Metric label="Installment" value={money.format(settlementOffer.installmentAmount)} />
              <Metric label="Final due" value={settlementOffer.finalInstallmentDate} />
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate">{settlementOffer.message}</p>
            <div className="mt-4 rounded-md border border-line bg-paper p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-semibold">Late-fee estimate</h3>
                  <p className="mt-1 text-sm text-slate">Planning estimate using a 1.5% monthly rate. Confirm contract terms before charging.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportLateFeeEstimate}>
                  <Download size={16} /> Export estimate
                </button>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <Metric label="Days overdue" value={String(lateFeeEstimate.overdueDays)} />
                <Metric label="Estimated fee" value={money.format(lateFeeEstimate.estimatedFee)} />
                <Metric label="Total with fee" value={money.format(lateFeeEstimate.totalWithFee)} />
              </div>
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Collection queue</h2>
                <p className="mt-1 text-sm text-slate">{portfolio.invoiceCount} invoice{portfolio.invoiceCount === 1 ? '' : 's'} tracked locally for this browser.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold text-moss" onClick={saveToQueue}>
                  <Save size={16} /> Save current invoice
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold text-moss" onClick={exportQueueCsv}>
                  <Download size={16} /> Export queue
                </button>
                <button className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold text-moss" onClick={exportQueueCalendar}>
                  <CalendarPlus size={16} /> Queue calendar
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-4">
              <Metric label="Current" value={String(portfolio.agingBuckets.current)} />
              <Metric label="Watch" value={String(portfolio.agingBuckets.watch)} />
              <Metric label="Late" value={String(portfolio.agingBuckets.late)} />
              <Metric label="Critical" value={String(portfolio.agingBuckets.critical)} />
            </div>
            <div className="mt-4 rounded-md border border-line bg-paper p-3">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-semibold">A/R health score</h3>
                  <p className="mt-1 text-sm text-slate">{arHealth.summary}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportARHealthBrief}>
                  <Download size={16} /> Export brief
                </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportOwnerReport}>
                    <FileText size={16} /> Owner report
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportWeeklyReviewPacket}>
                    <FileText size={16} /> Weekly packet
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportHandoffBundle}>
                    <FileText size={16} /> Handoff bundle
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportOwnerDashboard}>
                    <FileText size={16} /> Dashboard
                  </button>
                <div className="rounded-md border border-line bg-white px-4 py-3 text-center">
                  <p className="text-xs font-semibold uppercase text-slate">{arHealth.grade.replace('_', ' ')}</p>
                  <p className="text-3xl font-bold text-moss">{arHealth.score}</p>
                </div>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Metric label="Due follow-ups" value={String(arHealth.dueFollowUps)} />
                <Metric label="Missed promises" value={String(arHealth.brokenPromises)} />
                <Metric label="Open disputes" value={String(arHealth.disputedInvoices)} />
              </div>
              <ul className="mt-3 grid gap-1 text-sm text-slate">
                {arHealth.recommendations.map((recommendation) => <li key={recommendation}>{recommendation}</li>)}
              </ul>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">A/R KPI scorecard</h3>
                  <p className="mt-1 text-sm text-slate">{arKpiScorecard.summary}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportARKpiScorecard}>
                  <Download size={16} /> Export scorecard
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-4">
                <Metric label="DSO proxy" value={`${arKpiScorecard.dsoProxyDays} days`} />
                <Metric label="Overdue ratio" value={`${Math.round(arKpiScorecard.overdueRatio * 100)}%`} />
                <Metric label="Blocked cash" value={money.format(arKpiScorecard.blockedCash)} />
                <Metric label="Promised cash" value={money.format(arKpiScorecard.promisedCash)} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Assistant handoff SOP</h3>
                  <p className="mt-1 text-sm text-slate">{assistantHandoffSop.summary}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportAssistantHandoffSop}>
                  <FileText size={16} /> Export SOP
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-4">
                <Metric label="Due actions" value={String(assistantHandoffSop.dueActionCount)} />
                <Metric label="Priority calls" value={String(assistantHandoffSop.callCount)} />
                <Metric label="Blockers" value={String(assistantHandoffSop.blockedCount)} />
                <Metric label="Promises" value={String(assistantHandoffSop.promisedCount)} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">A/R aging report</h3>
                  <p className="mt-1 text-sm text-slate">{agingReport.rows.length} open invoice{agingReport.rows.length === 1 ? '' : 's'} bucketed for accounting review.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportAgingReport}>
                  <Download size={16} /> Export aging
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-5">
                <Metric label="Current" value={money.format(agingReport.totals.current)} />
                <Metric label="1-30" value={money.format(agingReport.totals['1_30'])} />
                <Metric label="31-60" value={money.format(agingReport.totals['31_60'])} />
                <Metric label="61-90" value={money.format(agingReport.totals['61_90'])} />
                <Metric label="90+" value={money.format(agingReport.totals['90_plus'])} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Payment plan schedule</h3>
                  <p className="mt-1 text-sm text-slate">{paymentPlanSchedule.length} overdue invoice{paymentPlanSchedule.length === 1 ? '' : 's'} with deposit and three-installment options.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportPaymentPlanSchedule}>
                  <Download size={16} /> Export plans
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Metric label="Plan rows" value={String(paymentPlanSchedule.length)} />
                <Metric label="Deposit ask" value={money.format(paymentPlanDepositTotal)} />
                <Metric label="First due" value={paymentPlanSchedule[0]?.depositDueDate || 'None'} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Collections policy</h3>
                  <p className="mt-1 text-sm text-slate">{collectionsPolicy.summary}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCollectionsPolicy}>
                  <FileText size={16} /> Export policy
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Metric label="Policy posture" value={collectionsPolicy.riskPosture} />
                <Metric label="Open invoices" value={String(collectionsPolicy.invoiceCount)} />
                <Metric label="Generated" value={collectionsPolicy.generatedDate} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Compliance review</h3>
                  <p className="mt-1 text-sm text-slate">{complianceReview.summary}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportComplianceReview}>
                  <ShieldCheck size={16} /> Export review
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-4">
                <Metric label="Review level" value={complianceReview.reviewLevel} />
                <Metric label="Final notices" value={String(complianceReview.finalNoticeReadyCount)} />
                <Metric label="Dispute holds" value={String(complianceReview.disputeHoldCount)} />
                <Metric label="Missed promises" value={String(complianceReview.missedPromiseCount)} />
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Escalation memo</h3>
                  <p className="mt-1 text-sm text-slate">{escalationMemo.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportEscalationMemo}>
                    <FileText size={16} /> Export memo
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportFinalNoticeDemandLetter}>
                    <FileText size={16} /> Final notice
                  </button>
                </div>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-4">
                <Metric label="Final notice" value={String(escalationMemo.finalNoticeCount)} />
                <Metric label="Broken promises" value={String(escalationMemo.brokenPromiseCount)} />
                <Metric label="Blocked" value={String(escalationMemo.blockedDisputeCount)} />
                <Metric label="Calls" value={String(escalationMemo.phoneCallCount)} />
              </div>
              <div className="mt-3 grid gap-2">
                {escalationMemo.items.length ? escalationMemo.items.slice(0, 3).map((item) => (
                  <article key={`${item.invoiceNumber}-${item.lane}`} className="rounded-md border border-line bg-paper p-3">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-semibold">{item.clientName} - {item.invoiceNumber}</p>
                        <p className="mt-1 text-xs text-slate">{item.lane.replace('_', ' ')} / {item.overdueDays} days overdue</p>
                      </div>
                      <p className="text-sm font-semibold text-moss">{new Intl.NumberFormat('en-US', { style: 'currency', currency: item.currency || 'USD' }).format(item.amount)}</p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate">{item.action}</p>
                  </article>
                )) : <p className="text-sm text-slate">No open invoices need escalation.</p>}
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Cash forecast</h3>
                  <p className="mt-1 text-sm text-slate">Expected cash timing across promises, scheduled invoices, follow-ups, and blocked disputes.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCashForecast}>
                  <Download size={16} /> Export forecast
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Metric label="Expected this month" value={money.format(forecastExpectedThisMonth)} />
                <Metric label="Blocked cash" value={money.format(forecastBlocked)} />
                <Metric label="Forecast rows" value={String(cashForecast.length)} />
              </div>
              <div className="mt-3 grid gap-2">
                {cashForecast.length ? cashForecast.slice(0, 4).map((row) => (
                  <article key={`${row.invoiceNumber}-${row.confidence}-${row.expectedDate}`} className="rounded-md border border-line bg-paper p-3">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-semibold">{row.clientName} - {row.invoiceNumber}</p>
                        <p className="mt-1 text-xs text-slate">{row.confidence.replace('_', ' ')} · {row.expectedDate}</p>
                      </div>
                      <p className="text-sm font-semibold text-moss">{new Intl.NumberFormat('en-US', { style: 'currency', currency: row.currency || 'USD' }).format(row.amount)}</p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate">{row.reason}</p>
                  </article>
                )) : <p className="text-sm text-slate">No open invoices are currently forecasted.</p>}
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Today&apos;s collection actions</h3>
                  <p className="mt-1 text-sm text-slate">{dailyActions.length} follow-up{dailyActions.length === 1 ? '' : 's'} due now.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={copyDailyActions}>
                    <ClipboardCopy size={16} /> Copy actions
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportDailyActions}>
                    <Download size={16} /> Export actions
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportDailyMailMergeCsv}>
                    <Download size={16} /> Mail merge
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCallListCsv}>
                    <PhoneCall size={16} /> Call list
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCollectionsRoadmapCsv}>
                    <CalendarPlus size={16} /> 30-day roadmap
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCrmTaskCsv}>
                    <Download size={16} /> CRM tasks
                  </button>
                </div>
              </div>
              <div className="mt-3 grid gap-2">
                {dailyActions.length ? dailyActions.slice(0, 4).map((action) => (
                  <article key={`${action.invoice.id}-${action.stage}`} className="rounded-md border border-line bg-paper p-3">
                    <p className="text-sm font-semibold">{action.invoice.clientName} - {action.invoice.invoiceNumber}</p>
                    <p className="mt-1 text-xs text-slate">{action.stage} · {action.subject}</p>
                  </article>
                )) : <p className="text-sm text-slate">No invoice follow-ups are due today.</p>}
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Client account summary</h3>
                  <p className="mt-1 text-sm text-slate">{clientSummaries.length} open client account{clientSummaries.length === 1 ? '' : 's'}.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportClientSummaryCsv}>
                    <Download size={16} /> Export clients
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportClientStatements}>
                    <FileText size={16} /> Export statements
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportClientPaymentRequest}>
                    <FileText size={16} /> Payment request
                  </button>
                </div>
              </div>
              <div className="mt-3 grid gap-2">
                {clientSummaries.length ? clientSummaries.slice(0, 4).map((client) => (
                  <article key={client.clientEmail || client.clientName} className="rounded-md border border-line bg-paper p-3">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-semibold">{client.clientName}</p>
                        <p className="mt-1 text-xs text-slate">{client.invoiceCount} open invoice{client.invoiceCount === 1 ? '' : 's'} · {client.highestRisk}</p>
                      </div>
                      <p className="text-sm font-semibold text-moss">{new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency || 'USD' }).format(client.overdueTotal)} overdue</p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate">Next: {client.nextBestAction}</p>
                  </article>
                )) : <p className="text-sm text-slate">No open client accounts are currently tracked.</p>}
              </div>
            </div>
            <div className="mt-4 rounded-md border border-line bg-white p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">Client risk register</h3>
                  <p className="mt-1 text-sm text-slate">{clientRiskRegister.length} client risk row{clientRiskRegister.length === 1 ? '' : 's'} with overdue exposure, blockers, promises, and next actions.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportClientRiskRegister}>
                  <Download size={16} /> Export risk register
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <Metric label="At-risk clients" value={String(riskRegisterAtRiskClients)} />
                <Metric label="Open disputes" value={String(riskRegisterDisputes)} />
                <Metric label="Missed promises" value={String(riskRegisterPromises)} />
              </div>
              <div className="mt-3 grid gap-2">
                {clientRiskRegister.length ? clientRiskRegister.slice(0, 3).map((client) => (
                  <article key={`${client.clientEmail || client.clientName}-risk`} className="rounded-md border border-line bg-paper p-3">
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-sm font-semibold">{client.clientName}</p>
                        <p className="mt-1 text-xs text-slate">{client.highestRisk} risk · {client.invoiceCount} open invoice{client.invoiceCount === 1 ? '' : 's'}</p>
                      </div>
                      <p className="text-sm font-semibold text-moss">{new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency || 'USD' }).format(client.overdueTotal)} overdue</p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate">{client.riskReason}</p>
                    <p className="mt-1 text-xs leading-5 text-slate">Next: {client.nextBestAction}</p>
                  </article>
                )) : <p className="text-sm text-slate">No client risk rows are currently tracked.</p>}
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              {prioritizedPortfolioInvoices.map((item) => {
                const itemPlan = buildInvoicePlan(item);
                return (
                  <article key={item.id} className="grid gap-3 rounded-md border border-line bg-paper p-3 md:grid-cols-[1.2fr_0.8fr_1fr_auto] md:items-center">
                    <div>
                      <p className="font-semibold">{item.clientName}</p>
                      <p className="text-sm text-slate">{item.invoiceNumber} · due {item.dueDate} · {item.status}</p>
                      {item.promise ? <p className="mt-1 text-xs font-semibold text-moss">Promise: {item.promise.promisedDate} · {item.promise.note}</p> : null}
                      {item.dispute ? <p className="mt-1 text-xs font-semibold text-burnt">Dispute: {item.dispute.reason} · owner {item.dispute.owner}</p> : null}
                    </div>
                    <p className="text-sm font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: item.currency || 'USD' }).format(item.amount)}</p>
                    <div>
                      <p className="text-sm font-semibold text-slate">{itemPlan.riskLabel}</p>
                      <p className="mt-1 text-xs leading-5 text-slate">Next: {itemPlan.nextBestAction}</p>
                    </div>
                    {item.id === 'preview' ? (
                      <span className="text-sm font-semibold text-moss">Preview</span>
                    ) : (
                      <div className="flex gap-2">
                        <button className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={() => setQueueStatus(item.id, item.status === 'paid' ? 'overdue' : 'paid')}>
                          {item.status === 'paid' ? 'Reopen' : 'Paid'}
                        </button>
                        {item.promise ? (
                          <button className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={() => clearPromise(item.id)}>
                            Promise
                          </button>
                        ) : null}
                        {item.dispute ? (
                          <button className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={() => clearDispute(item.id)}>
                            Dispute
                          </button>
                        ) : null}
                        <button className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-moss" aria-label={`Remove ${item.invoiceNumber}`} onClick={() => removeFromQueue(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Recovery value snapshot</h2>
                <p className="mt-2 text-sm leading-6 text-slate">{recoveryImpact.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportRecoveryValueReport}>
                  <Download size={16} /> Value report
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportRoiProposal}>
                  <FileText size={16} /> ROI proposal
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportBuyerEvaluationBrief}>
                  <FileText size={16} /> Buyer brief
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportFirstRunActionPlan}>
                  <FileText size={16} /> 15-min plan
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportCollectionsPlaybook}>
                  <FileText size={16} /> Playbook
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <Metric label="Cash at risk" value={money.format(recoveryImpact.openCashAtRisk)} />
              <Metric label="Overdue at risk" value={money.format(recoveryImpact.overdueCashAtRisk)} />
              <Metric label="Time saved" value={`${recoveryImpact.estimatedAdminMinutesSaved} min`} />
            </div>
            <p className="mt-3 text-sm font-semibold text-moss">Priority: {recoveryImpact.priority.toUpperCase()}</p>
          </section>

          <section id="pricing" className="rounded-md border-2 border-moss bg-lime p-5">
            <h2 className="text-xl font-semibold">CollectCue Pro - $15/month</h2>
            <p className="mt-2 text-slate">Unlimited invoices, saved client history, recurring reminders, Stripe-hosted billing, and export workflows.</p>
            <div className="mt-4 grid gap-2 md:grid-cols-3">
              <PricingStat label="Best for" value="5+ invoices/mo" />
              <PricingStat label="Break-even" value="1 follow-up" />
              <PricingStat label="Setup" value="CSV import" />
            </div>
            <ul className="mt-4 grid gap-2 text-sm font-semibold text-ink md:grid-cols-2">
              <li>Send-ready reminder drafts</li>
              <li>Collection queue and aging buckets</li>
              <li>Calendar and CSV exports</li>
              <li>Subscription lifecycle webhook readiness</li>
            </ul>
            <button className="mt-4 inline-flex items-center gap-2 rounded-md bg-moss px-4 py-3 font-semibold text-white" onClick={startCheckout}>
              <CreditCard size={18} /> Start Pro
            </button>
            {checkoutError ? <p className="mt-3 font-semibold text-clay">{checkoutError}</p> : null}
          </section>

          <section className="rounded-md border border-line bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Readiness status</h2>
                <p className="mt-1 text-sm text-slate">Revenue activation steps stay visible until checkout is live.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportBillingChecklist}>
                  <Download size={16} /> Billing checklist
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportPaymentActivationPacket}>
                  <Download size={16} /> Payment packet
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportDatabaseActivationPacket}>
                  <Download size={16} /> Database packet
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportManualPaidPilotPacket}>
                  <Download size={16} /> Paid pilot packet
                </button>
                <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={exportBuyerTrustPilotTerms}>
                  <Download size={16} /> Trust packet
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <Metric label="Billing" value={runtimeStatus?.payment.canAcceptLivePayments ? 'Live' : 'Needs Stripe'} />
              <Metric label="Webhook" value={runtimeStatus?.payment.webhookConfigured ? 'Configured' : 'Not active'} />
              <Metric label="Database" value={runtimeStatus?.database.mode === 'supabase' ? 'Supabase' : 'Local/file'} />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate">
              {runtimeStatus?.payment.canAcceptLivePayments
                ? 'Checkout is configured for live payments.'
                : 'Checkout is gated until Stripe Checkout env vars or a Stripe Payment Link are configured.'}
            </p>
          </section>

          <section id="paid-beta" className="rounded-md border border-line bg-white p-4">
            <h2 className="text-xl font-semibold">Join the paid beta list</h2>
            <p className="mt-2 text-sm leading-6 text-slate">Capture purchase intent while billing is being activated. Use this when a visitor wants saved history and recurring follow-up but checkout is not live yet.</p>
            <div className="mt-4 grid gap-3 md:grid-cols-[1.1fr_0.75fr_0.75fr_1.2fr_auto] md:items-end">
              <Field id="lead-email" label="Work email" value={leadEmail} onChange={setLeadEmail} />
              <label className="text-sm font-semibold">
                Business type
                <select className="mt-1 w-full rounded-md border border-line px-3 py-2" value={leadBusinessType} onChange={(event) => setLeadBusinessType(event.target.value)}>
                  <option value="agency">Agency</option>
                  <option value="freelancer">Freelancer</option>
                  <option value="bookkeeper">Bookkeeper</option>
                  <option value="consultant">Consultant</option>
                  <option value="contractor">Contractor</option>
                </select>
              </label>
              <label className="text-sm font-semibold">
                Invoice volume
                <select className="mt-1 w-full rounded-md border border-line px-3 py-2" value={leadInvoiceVolume} onChange={(event) => setLeadInvoiceVolume(event.target.value)}>
                  <option value="1-5 invoices/month">1-5/month</option>
                  <option value="6-15 invoices/month">6-15/month</option>
                  <option value="16-50 invoices/month">16-50/month</option>
                  <option value="50+ invoices/month">50+/month</option>
                </select>
              </label>
              <Field label="Biggest collection pain" value={leadCollectionPain} onChange={setLeadCollectionPain} />
              <div className="grid gap-2">
                <button className="inline-flex items-center justify-center rounded-md bg-moss px-4 py-3 font-semibold text-white" onClick={submitLead}>
                  Save lead
                </button>
                <button className="inline-flex items-center justify-center rounded-md border border-line bg-white px-4 py-3 font-semibold text-moss" onClick={exportLeadCsv}>
                  Export leads
                </button>
                <button className="inline-flex items-center justify-center rounded-md border border-line bg-white px-4 py-3 font-semibold text-moss" onClick={exportLeadFollowUpPacket}>
                  Follow-up packet
                </button>
                <button className="inline-flex items-center justify-center rounded-md border border-line bg-white px-4 py-3 font-semibold text-moss" onClick={exportLeadSalesKit}>
                  Sales kit
                </button>
              </div>
            </div>
            {leadStatus ? <p className="mt-3 text-sm font-semibold text-moss">{leadStatus}</p> : null}
          </section>
        </div>
      </section>
      <footer className="mx-auto max-w-7xl px-4 pb-8 text-sm text-slate">
        <Link className="font-semibold text-moss" href="/privacy">Privacy</Link>
        <span> · </span>
        <Link className="font-semibold text-moss" href="/terms">Terms</Link>
        <span> · CollectCue is not legal, accounting, or debt-collection advice.</span>
      </footer>
    </main>
  );
}

function Field({ id, label, value, onChange, type = 'text' }: { id?: string; label: string; value: string; type?: string; onChange: (value: string) => void }) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input id={id} className="mt-1 w-full rounded-md border border-line px-3 py-2" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-md border border-line bg-white p-4">
      <p className="text-sm text-slate">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </article>
  );
}

function CopyCard({ icon, title, body, onCopy }: { icon: React.ReactNode; title: string; body: string; onCopy: () => void }) {
  return (
    <article className="rounded-md border border-line bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-ink">{icon}{title}</div>
        <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-moss" onClick={onCopy}>
          <ClipboardCopy size={16} /> Copy
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate">{body}</p>
    </article>
  );
}

function PricingStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-slate">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}

function downloadText(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function sampleInvoiceCsv() {
  return [
    'client_name,client_email,invoice_number,amount,currency,due_date,description,tone',
    'Northstar Dental,ap@northstar.example,INV-2026-41,2400,USD,2026-06-10,Monthly support,firm',
    'Riverfront Studio,owner@riverfront.example,INV-2026-42,875,USD,2026-06-20,Design sprint,executive'
  ].join('\n');
}

function invoiceToSearchParams(invoice: InvoiceInput) {
  const params = new URLSearchParams();
  params.set('clientName', invoice.clientName);
  params.set('clientEmail', invoice.clientEmail);
  params.set('invoiceNumber', invoice.invoiceNumber);
  params.set('amount', String(invoice.amount));
  params.set('currency', invoice.currency);
  params.set('dueDate', invoice.dueDate);
  params.set('workDescription', invoice.workDescription);
  params.set('paymentLink', invoice.paymentLink);
  params.set('tone', invoice.tone);
  return params;
}

function invoiceFromSearchParams(search: string): InvoiceInput | null {
  const params = new URLSearchParams(search);
  if (!params.has('invoiceNumber')) return null;
  const amount = Number(params.get('amount'));
  const tone = params.get('tone');
  return {
    clientName: params.get('clientName') || defaultInvoice.clientName,
    clientEmail: params.get('clientEmail') || defaultInvoice.clientEmail,
    invoiceNumber: params.get('invoiceNumber') || defaultInvoice.invoiceNumber,
    amount: Number.isFinite(amount) && amount > 0 ? amount : defaultInvoice.amount,
    currency: (params.get('currency') || defaultInvoice.currency).toUpperCase().slice(0, 3),
    dueDate: validDate(params.get('dueDate')) ? params.get('dueDate')! : defaultInvoice.dueDate,
    workDescription: params.get('workDescription') || defaultInvoice.workDescription,
    paymentLink: params.get('paymentLink') || '',
    tone: tone === 'friendly' || tone === 'firm' || tone === 'executive' || tone === 'final' ? tone : defaultInvoice.tone
  };
}

function validDate(value: string | null) {
  if (!value) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime());
}

function prioritizeInvoices(invoices: PortfolioInvoice[]) {
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };
  return [...invoices].sort((left, right) => {
    if (left.status === 'paid' && right.status !== 'paid') return 1;
    if (right.status === 'paid' && left.status !== 'paid') return -1;
    const leftPlan = buildInvoicePlan(left);
    const rightPlan = buildInvoicePlan(right);
    const riskDelta = riskRank[rightPlan.risk] - riskRank[leftPlan.risk];
    if (riskDelta) return riskDelta;
    return new Date(left.dueDate).getTime() - new Date(right.dueDate).getTime();
  });
}

function csvEscape(value: string) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function mailtoHref(email: string, subject: string, body: string) {
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
