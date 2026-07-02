export type InvoiceInput = {
  clientName: string;
  clientEmail: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  dueDate: string;
  workDescription: string;
  paymentLink: string;
  tone: 'friendly' | 'firm' | 'executive' | 'final';
};

export type Reminder = {
  stage: string;
  subject: string;
  body: string;
  recommendedSendDate: string;
};

export type InvoicePlan = {
  overdueDays: number;
  risk: 'current' | 'watch' | 'late' | 'critical';
  riskLabel: string;
  reminders: Reminder[];
  callScript: string;
  paymentPlan: string;
  nextBestAction: string;
};

export type PortfolioInvoice = InvoiceInput & {
  id: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  promise?: PaymentPromise;
  dispute?: DisputeBlocker;
};

export type PaymentPromise = {
  promisedDate: string;
  note: string;
  createdAt: string;
};

export type DisputeBlocker = {
  reason: string;
  owner: string;
  nextStep: string;
  createdAt: string;
};

export type PortfolioSummary = {
  invoiceCount: number;
  openTotal: number;
  overdueTotal: number;
  criticalCount: number;
  nextFollowUpDate: string;
  agingBuckets: Record<InvoicePlan['risk'], number>;
};

export type CollectionAction = {
  invoice: PortfolioInvoice;
  stage: string;
  recommendedSendDate: string;
  subject: string;
  body: string;
  risk: InvoicePlan['risk'];
  nextBestAction: string;
};

export type ClientAccountSummary = {
  clientName: string;
  clientEmail: string;
  invoiceCount: number;
  openTotal: number;
  overdueTotal: number;
  highestRisk: InvoicePlan['risk'];
  nextBestAction: string;
};

export type ClientRiskRegisterRow = {
  clientName: string;
  clientEmail: string;
  invoiceCount: number;
  openTotal: number;
  overdueTotal: number;
  highestRisk: InvoicePlan['risk'];
  missedPromises: number;
  openDisputes: number;
  nextBestAction: string;
  riskReason: string;
};

export type RecoveryImpact = {
  monthlyPrice: number;
  openCashAtRisk: number;
  overdueCashAtRisk: number;
  estimatedAdminMinutesSaved: number;
  breakEvenInvoiceAmount: number;
  priority: 'low' | 'medium' | 'high';
  summary: string;
};

export type SettlementOffer = {
  invoiceNumber: string;
  clientName: string;
  amountDue: number;
  currency: string;
  depositAmount: number;
  remainingBalance: number;
  installmentCount: number;
  installmentAmount: number;
  firstInstallmentDate: string;
  finalInstallmentDate: string;
  summary: string;
  message: string;
};

export type ARHealthScore = {
  score: number;
  grade: 'strong' | 'watch' | 'at_risk' | 'urgent';
  overdueRatio: number;
  dueFollowUps: number;
  brokenPromises: number;
  disputedInvoices: number;
  criticalInvoices: number;
  summary: string;
  recommendations: string[];
};

export type AgingReportRow = {
  clientName: string;
  clientEmail: string;
  invoiceNumber: string;
  dueDate: string;
  daysOverdue: number;
  amount: number;
  currency: string;
  bucket: 'current' | '1_30' | '31_60' | '61_90' | '90_plus';
  status: string;
};

export type AgingReport = {
  generatedDate: string;
  rows: AgingReportRow[];
  totals: Record<AgingReportRow['bucket'], number>;
  openTotal: number;
  overdueTotal: number;
};

export type PaymentPlanScheduleRow = {
  clientName: string;
  clientEmail: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  depositAmount: number;
  firstInstallmentAmount: number;
  secondInstallmentAmount: number;
  finalInstallmentAmount: number;
  depositDueDate: string;
  firstInstallmentDueDate: string;
  secondInstallmentDueDate: string;
  finalInstallmentDueDate: string;
  daysOverdue: number;
  recommendation: string;
};

export type ARKpiScorecard = {
  generatedDate: string;
  invoiceCount: number;
  openTotal: number;
  overdueTotal: number;
  blockedCash: number;
  promisedCash: number;
  overdueRatio: number;
  dsoProxyDays: number;
  healthScore: number;
  healthGrade: ARHealthScore['grade'];
  topPriority: string;
  summary: string;
  scorecardText: string;
};

export type AssistantHandoffSop = {
  generatedDate: string;
  openInvoiceCount: number;
  dueActionCount: number;
  callCount: number;
  blockedCount: number;
  promisedCount: number;
  summary: string;
  sopText: string;
};

export type CashForecastRow = {
  clientName: string;
  invoiceNumber: string;
  expectedDate: string;
  amount: number;
  currency: string;
  confidence: 'promised' | 'scheduled' | 'follow_up' | 'blocked';
  reason: string;
};

export type EscalationMemoItem = {
  clientName: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  overdueDays: number;
  lane: 'pause_dispute' | 'broken_promise' | 'final_notice' | 'phone_call' | 'payment_plan' | 'scheduled';
  action: string;
  rationale: string;
};

export type EscalationMemo = {
  generatedDate: string;
  openInvoiceCount: number;
  finalNoticeCount: number;
  brokenPromiseCount: number;
  blockedDisputeCount: number;
  phoneCallCount: number;
  paymentPlanCount: number;
  scheduledCount: number;
  items: EscalationMemoItem[];
  summary: string;
  message: string;
};

export type CollectionsPolicy = {
  generatedDate: string;
  invoiceCount: number;
  riskPosture: 'standard' | 'watch' | 'strict';
  summary: string;
  policyText: string;
};

export type ComplianceReview = {
  generatedDate: string;
  reviewLevel: 'clear' | 'review' | 'caution';
  finalNoticeReadyCount: number;
  disputeHoldCount: number;
  missedPromiseCount: number;
  summary: string;
  reviewText: string;
};

export type LateFeeEstimate = {
  invoiceNumber: string;
  clientName: string;
  overdueDays: number;
  monthlyRate: number;
  estimatedFee: number;
  totalWithFee: number;
  currency: string;
  message: string;
};

export type InvoiceCsvImportResult = {
  invoices: PortfolioInvoice[];
  skippedRows: number;
};

export type InvoiceCsvReadinessRow = {
  rowNumber: number;
  status: 'ready' | 'skipped';
  invoiceNumber: string;
  clientName: string;
  issues: string[];
};

export type InvoiceCsvReadinessReport = {
  readyRows: number;
  skippedRows: number;
  rows: InvoiceCsvReadinessRow[];
  reportText: string;
};

export type PaidPilotLead = {
  email: string;
  businessType: string;
  invoiceVolume: string;
  collectionPain?: string;
  source?: string;
  createdAt?: string;
};

export type WorkspaceSnapshot = {
  app: 'CollectCue';
  version: 1;
  exportedAt: string;
  invoices: PortfolioInvoice[];
};

export type WorkspaceSnapshotImportResult = {
  invoices: PortfolioInvoice[];
  skippedRows: number;
  error?: string;
};

const dayMs = 86_400_000;
const defaultMonthlyPrice = 15;

export function daysOverdue(dueDate: string, now = new Date()) {
  const due = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(due.getTime())) return 0;
  return Math.floor((startOfDay(now).getTime() - due.getTime()) / dayMs);
}

export function classifyRisk(overdueDays: number): InvoicePlan['risk'] {
  if (overdueDays <= 0) return 'current';
  if (overdueDays <= 7) return 'watch';
  if (overdueDays <= 21) return 'late';
  return 'critical';
}

export function buildInvoicePlan(input: InvoiceInput, now = new Date()): InvoicePlan {
  const overdue = daysOverdue(input.dueDate, now);
  const risk = classifyRisk(overdue);
  const amount = formatMoney(input.amount, input.currency);
  const due = formatDate(input.dueDate);
  const payLine = input.paymentLink ? `\n\nPayment link: ${input.paymentLink}` : '';
  const intro = toneIntro(input.tone);
  const reminders: Reminder[] = [
    {
      stage: 'Before due',
      recommendedSendDate: offsetDate(input.dueDate, -2),
      subject: `Upcoming payment reminder for invoice ${input.invoiceNumber}`,
      body: `${intro}This is a quick reminder that invoice ${input.invoiceNumber} for ${amount} is due on ${due} for ${input.workDescription}.${payLine}\n\nThank you,\nYour team`
    },
    {
      stage: 'Due today',
      recommendedSendDate: input.dueDate,
      subject: `Invoice ${input.invoiceNumber} is due today`,
      body: `${intro}Invoice ${input.invoiceNumber} for ${amount} is due today. Please let us know if anything is needed on your side to complete payment.${payLine}\n\nThank you,\nYour team`
    },
    {
      stage: '7 days overdue',
      recommendedSendDate: offsetDate(input.dueDate, 7),
      subject: `Follow-up: invoice ${input.invoiceNumber} is now overdue`,
      body: `${intro}Our records show invoice ${input.invoiceNumber} for ${amount} is now overdue. Could you confirm when payment will be scheduled?${payLine}\n\nIf there is an issue with the invoice, please reply and we will resolve it quickly.`
    },
    {
      stage: '14 days overdue',
      recommendedSendDate: offsetDate(input.dueDate, 14),
      subject: `Action needed: overdue invoice ${input.invoiceNumber}`,
      body: `We are following up again on invoice ${input.invoiceNumber} for ${amount}, originally due on ${due}. Please send payment or confirm the payment date by reply.${payLine}\n\nIf payment has already been sent, please share the confirmation so we can reconcile it.`
    },
    {
      stage: 'Final notice',
      recommendedSendDate: offsetDate(input.dueDate, 28),
      subject: `Final reminder before escalation: invoice ${input.invoiceNumber}`,
      body: `This is a final reminder for invoice ${input.invoiceNumber} for ${amount}. Unless payment is received or a payment date is confirmed, this account may be placed on hold and escalated according to our payment terms.${payLine}`
    }
  ];

  return {
    overdueDays: overdue,
    risk,
    riskLabel: riskLabel(risk, overdue),
    reminders,
    callScript: `Hi ${input.clientName}, this is a quick call about invoice ${input.invoiceNumber} for ${amount}. I wanted to confirm whether it is approved for payment and whether there is anything you need from us to get it paid.`,
    paymentPlan: `Offer 50% now (${formatMoney(input.amount * 0.5, input.currency)}) and 50% within 14 days (${formatMoney(input.amount * 0.5, input.currency)}) if the client cannot pay in full immediately.`,
    nextBestAction: nextBestAction(risk)
  };
}

export function invoiceToCsvRow(input: InvoiceInput, plan: InvoicePlan) {
  return [
    input.clientName,
    input.clientEmail,
    input.invoiceNumber,
    String(input.amount),
    input.currency,
    input.dueDate,
    String(plan.overdueDays),
    plan.risk,
    plan.nextBestAction
  ].map(csvEscape).join(',');
}

export function buildCollectionPacket(input: InvoiceInput, plan: InvoicePlan) {
  return [
    `CollectCue collection packet`,
    `Client: ${input.clientName} <${input.clientEmail}>`,
    `Invoice: ${input.invoiceNumber}`,
    `Amount: ${formatMoney(input.amount, input.currency)}`,
    `Due date: ${formatDate(input.dueDate)}`,
    `Risk: ${plan.riskLabel}`,
    `Next action: ${plan.nextBestAction}`,
    input.paymentLink ? `Payment link: ${input.paymentLink}` : 'Payment link: not provided',
    '',
    'Reminder sequence',
    ...plan.reminders.flatMap((reminder) => [
      '',
      `${reminder.stage} - ${reminder.recommendedSendDate}`,
      `Subject: ${reminder.subject}`,
      reminder.body
    ]),
    '',
    'Call script',
    plan.callScript,
    '',
    'Payment plan offer',
    plan.paymentPlan
  ].join('\n');
}

export function summarizePortfolio(invoices: PortfolioInvoice[], now = new Date()): PortfolioSummary {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const overdueInvoices = openInvoices.filter((invoice) => daysOverdue(invoice.dueDate, now) > 0);
  const criticalCount = overdueInvoices.filter((invoice) => classifyRisk(daysOverdue(invoice.dueDate, now)) === 'critical').length;
  const agingBuckets = openInvoices.reduce<Record<InvoicePlan['risk'], number>>(
    (buckets, invoice) => {
      const bucket = classifyRisk(daysOverdue(invoice.dueDate, now));
      buckets[bucket] += 1;
      return buckets;
    },
    { current: 0, watch: 0, late: 0, critical: 0 }
  );
  const nextFollowUpDate = overdueInvoices
    .map((invoice) => nextReminderDate(invoice.dueDate, now))
    .sort()[0] ?? '';

  return {
    invoiceCount: invoices.length,
    openTotal: openInvoices.reduce((sum, invoice) => sum + invoice.amount, 0),
    overdueTotal: overdueInvoices.reduce((sum, invoice) => sum + invoice.amount, 0),
    criticalCount,
    nextFollowUpDate,
    agingBuckets
  };
}

export function buildAgingReport(invoices: PortfolioInvoice[], now = new Date()): AgingReport {
  const rows = invoices
    .filter((invoice) => invoice.status !== 'paid')
    .map((invoice) => {
      const overdue = daysOverdue(invoice.dueDate, now);
      return {
        clientName: invoice.clientName,
        clientEmail: invoice.clientEmail,
        invoiceNumber: invoice.invoiceNumber,
        dueDate: invoice.dueDate,
        daysOverdue: overdue,
        amount: invoice.amount,
        currency: invoice.currency || 'USD',
        bucket: agingBucket(overdue),
        status: invoice.status || (overdue > 0 ? 'overdue' : 'sent')
      };
    })
    .sort((left, right) => {
      const overdueDelta = right.daysOverdue - left.daysOverdue;
      if (overdueDelta) return overdueDelta;
      return right.amount - left.amount;
    });

  const totals: AgingReport['totals'] = { current: 0, '1_30': 0, '31_60': 0, '61_90': 0, '90_plus': 0 };
  rows.forEach((row) => {
    totals[row.bucket] += row.amount;
  });

  return {
    generatedDate: localDateKey(now),
    rows,
    totals,
    openTotal: rows.reduce((sum, row) => sum + row.amount, 0),
    overdueTotal: rows.filter((row) => row.daysOverdue > 0).reduce((sum, row) => sum + row.amount, 0)
  };
}

export function buildAgingReportCsv(invoices: PortfolioInvoice[], now = new Date()) {
  const report = buildAgingReport(invoices, now);
  const rows = report.rows.map((row) => [
    row.clientName,
    row.clientEmail,
    row.invoiceNumber,
    row.dueDate,
    String(row.daysOverdue),
    row.bucket,
    String(row.amount),
    row.currency,
    row.status
  ].map(csvEscape).join(','));

  return [
    'client_name,client_email,invoice_number,due_date,days_overdue,aging_bucket,amount,currency,status',
    ...rows
  ].join('\n');
}

export function buildReminderCalendar(input: InvoiceInput, plan: InvoicePlan) {
  const events = reminderEvents(input, plan);

  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CollectCue//Invoice Reminders//EN', ...events, 'END:VCALENDAR'].join('\r\n');
}

export function buildPortfolioReminderCalendar(invoices: PortfolioInvoice[]) {
  const events = invoices.flatMap((invoice) => reminderEvents(invoice, buildInvoicePlan(invoice)));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CollectCue//Collection Queue//EN', ...events, 'END:VCALENDAR'].join('\r\n');
}

export function buildDailyCollectionActions(invoices: PortfolioInvoice[], now = new Date()): CollectionAction[] {
  const today = startOfDay(now).toISOString().slice(0, 10);
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };

  return invoices
    .filter((invoice) => invoice.status !== 'paid')
    .flatMap((invoice) => {
      const plan = buildInvoicePlan(invoice, now);
      const reminder = [...plan.reminders]
        .filter((item) => item.recommendedSendDate <= today)
        .sort((left, right) => right.recommendedSendDate.localeCompare(left.recommendedSendDate))[0];

      if (!reminder) return [];
      return [{
        invoice,
        stage: reminder.stage,
        recommendedSendDate: reminder.recommendedSendDate,
        subject: reminder.subject,
        body: reminder.body,
        risk: plan.risk,
        nextBestAction: plan.nextBestAction
      }];
    })
    .sort((left, right) => {
      const riskDelta = riskRank[right.risk] - riskRank[left.risk];
      if (riskDelta) return riskDelta;
      return left.recommendedSendDate.localeCompare(right.recommendedSendDate);
    });
}

export function buildDailyActionsPacket(actions: CollectionAction[]) {
  if (!actions.length) return 'CollectCue daily actions\n\nNo invoice follow-ups are due today.';
  return [
    'CollectCue daily actions',
    '',
    ...actions.flatMap((action, index) => [
      `${index + 1}. ${action.invoice.clientName} - ${action.invoice.invoiceNumber}`,
      `Amount: ${formatMoney(action.invoice.amount, action.invoice.currency)}`,
      `Stage: ${action.stage}`,
      `Send date: ${action.recommendedSendDate}`,
      `Next action: ${action.nextBestAction}`,
      `Subject: ${action.subject}`,
      action.body,
      ''
    ])
  ].join('\n').trim();
}

export function buildDailyMailMergeCsv(actions: CollectionAction[]) {
  const rows = [
    'client_name,client_email,invoice_number,amount,currency,due_date,stage,send_date,subject,body,next_action'
  ];

  actions.forEach((action) => {
    rows.push([
      action.invoice.clientName,
      action.invoice.clientEmail,
      action.invoice.invoiceNumber,
      String(action.invoice.amount),
      action.invoice.currency,
      action.invoice.dueDate,
      action.stage,
      action.recommendedSendDate,
      action.subject,
      action.body,
      action.nextBestAction
    ].map(csvEscape).join(','));
  });

  return rows.join('\n');
}

export function buildCollectionsCallListCsv(invoices: PortfolioInvoice[], now = new Date()) {
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };
  const rows = [
    'priority,client_name,client_email,invoice_number,amount,currency,due_date,days_overdue,risk,status,next_action,call_script'
  ];

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .map((invoice) => {
      const plan = buildInvoicePlan(invoice, now);
      return { invoice, plan };
    })
    .sort((left, right) => {
      const riskDelta = riskRank[right.plan.risk] - riskRank[left.plan.risk];
      if (riskDelta) return riskDelta;
      const overdueDelta = right.plan.overdueDays - left.plan.overdueDays;
      if (overdueDelta) return overdueDelta;
      return right.invoice.amount - left.invoice.amount;
    })
    .forEach(({ invoice, plan }, index) => {
      rows.push([
        String(index + 1),
        invoice.clientName,
        invoice.clientEmail,
        invoice.invoiceNumber,
        String(invoice.amount),
        invoice.currency,
        invoice.dueDate,
        String(plan.overdueDays),
        plan.risk,
        invoice.status,
        plan.nextBestAction,
        plan.callScript
      ].map(csvEscape).join(','));
    });

  return rows.join('\n');
}

export function buildCrmTaskCsv(invoices: PortfolioInvoice[], now = new Date()) {
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };
  const today = localDateKey(now);
  const rows = [
    'task_title,client_name,client_email,invoice_number,amount,currency,due_date,task_due_date,priority,crm_stage,task_type,owner_note,email_subject,email_body'
  ];

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .map((invoice) => {
      const plan = buildInvoicePlan(invoice, now);
      const dueReminder = [...plan.reminders]
        .filter((reminder) => reminder.recommendedSendDate <= today)
        .sort((left, right) => right.recommendedSendDate.localeCompare(left.recommendedSendDate))[0] ?? plan.reminders[0];
      const hasDispute = Boolean(invoice.dispute?.reason || invoice.dispute?.nextStep);
      const missedPromise = Boolean(invoice.promise?.promisedDate && invoice.promise.promisedDate < today);
      const taskType = hasDispute ? 'resolve_blocker' : missedPromise ? 'promise_follow_up' : plan.overdueDays >= 28 ? 'final_notice' : plan.overdueDays >= 14 ? 'phone_call' : 'email_follow_up';
      const crmStage = hasDispute ? 'Blocked dispute' : missedPromise ? 'Missed promise' : plan.risk === 'critical' ? 'Final notice' : plan.risk === 'late' ? 'Phone follow-up' : plan.risk === 'watch' ? 'Email follow-up' : 'Scheduled reminder';
      const ownerNote = hasDispute
        ? `Owner ${invoice.dispute?.owner || 'unassigned'}: ${invoice.dispute?.nextStep || invoice.dispute?.reason || 'resolve blocker before requesting payment'}`
        : missedPromise
          ? `Payment was promised for ${invoice.promise?.promisedDate}; ${invoice.promise?.note || 'confirm same-day payment timing'}`
          : plan.nextBestAction;
      return {
        invoice,
        plan,
        reminder: dueReminder,
        taskType,
        crmStage,
        ownerNote
      };
    })
    .sort((left, right) => {
      const riskDelta = riskRank[right.plan.risk] - riskRank[left.plan.risk];
      if (riskDelta) return riskDelta;
      const overdueDelta = right.plan.overdueDays - left.plan.overdueDays;
      if (overdueDelta) return overdueDelta;
      return right.invoice.amount - left.invoice.amount;
    })
    .forEach(({ invoice, plan, reminder, taskType, crmStage, ownerNote }) => {
      rows.push([
        `${crmStage}: ${invoice.clientName} ${invoice.invoiceNumber}`,
        invoice.clientName,
        invoice.clientEmail,
        invoice.invoiceNumber,
        String(invoice.amount),
        invoice.currency,
        invoice.dueDate,
        today,
        plan.risk,
        crmStage,
        taskType,
        ownerNote,
        reminder.subject,
        reminder.body
      ].map(csvEscape).join(','));
    });

  return rows.join('\n');
}

export function buildCollectionsRoadmapCsv(invoices: PortfolioInvoice[], now = new Date(), horizonDays = 30) {
  const today = localDateKey(now);
  const horizon = offsetDate(today, Math.max(1, horizonDays));
  const rows = [
    'scheduled_date,channel,client_name,client_email,invoice_number,amount,currency,risk,status,action,owner_note'
  ];
  const roadmapRows: string[][] = [];

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .forEach((invoice) => {
      const plan = buildInvoicePlan(invoice, now);
      plan.reminders
        .filter((reminder) => reminder.recommendedSendDate >= today && reminder.recommendedSendDate <= horizon)
        .forEach((reminder) => {
          roadmapRows.push([
            reminder.recommendedSendDate,
            'email',
            invoice.clientName,
            invoice.clientEmail,
            invoice.invoiceNumber,
            String(invoice.amount),
            invoice.currency,
            plan.risk,
            invoice.status,
            `${reminder.stage}: ${reminder.subject}`,
            plan.nextBestAction
          ]);
        });

      if (plan.risk === 'late' || plan.risk === 'critical') {
        roadmapRows.push([
          today,
          'phone',
          invoice.clientName,
          invoice.clientEmail,
          invoice.invoiceNumber,
          String(invoice.amount),
          invoice.currency,
          plan.risk,
          invoice.status,
          plan.risk === 'critical' ? 'Call and prepare escalation' : 'Call to confirm payment date',
          plan.callScript
        ]);
      }

      if (invoice.promise?.promisedDate && invoice.promise.promisedDate <= horizon) {
        const scheduledPromiseCheck = invoice.promise.promisedDate < today ? today : invoice.promise.promisedDate;
        roadmapRows.push([
          scheduledPromiseCheck,
          'promise_check',
          invoice.clientName,
          invoice.clientEmail,
          invoice.invoiceNumber,
          String(invoice.amount),
          invoice.currency,
          plan.risk,
          invoice.status,
          'Verify promised payment and mark paid or reopen follow-up',
          invoice.promise.note || 'Confirm whether promised payment arrived.'
        ]);
      }

      if (invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep)) {
        roadmapRows.push([
          today,
          'blocker_resolution',
          invoice.clientName,
          invoice.clientEmail,
          invoice.invoiceNumber,
          String(invoice.amount),
          invoice.currency,
          plan.risk,
          invoice.status,
          invoice.dispute.nextStep || 'Resolve invoice blocker before requesting payment again',
          `Owner: ${invoice.dispute.owner || 'unassigned'}; Reason: ${invoice.dispute.reason || 'not specified'}`
        ]);
      }
    });

  roadmapRows
    .sort((left, right) => left[0].localeCompare(right[0]) || left[2].localeCompare(right[2]) || left[4].localeCompare(right[4]))
    .forEach((row) => rows.push(row.map(csvEscape).join(',')));

  return rows.join('\n');
}

export function buildRecoveryValueReport(summary: PortfolioSummary, monthlyPrice = defaultMonthlyPrice) {
  const impact = estimateRecoveryImpact(summary, monthlyPrice);
  const hoursSaved = Math.round((impact.estimatedAdminMinutesSaved / 60) * 10) / 10;
  const breakEvenMultiple = impact.openCashAtRisk > 0
    ? Math.max(1, Math.ceil(monthlyPrice / Math.max(1, impact.openCashAtRisk) * 100))
    : 1;

  return [
    'CollectCue recovery value report',
    '',
    `Plan price: ${formatMoney(impact.monthlyPrice, 'USD')}/month`,
    `Open cash at risk: ${formatMoney(impact.openCashAtRisk, 'USD')}`,
    `Overdue cash at risk: ${formatMoney(impact.overdueCashAtRisk, 'USD')}`,
    `Estimated admin time saved: ${impact.estimatedAdminMinutesSaved} minutes (${hoursSaved} hours)`,
    `Break-even invoice amount: ${formatMoney(impact.breakEvenInvoiceAmount, 'USD')}`,
    `Priority: ${impact.priority}`,
    `Break-even capture: recovering about ${breakEvenMultiple}% of open cash at risk can cover one month.`,
    '',
    impact.summary,
    '',
    'Use this report in sales calls, owner reviews, or paid-beta follow-up to show why one recovered invoice can justify the subscription.'
  ].join('\n');
}

export function buildRoiProposal(summary: PortfolioSummary, monthlyPrice = defaultMonthlyPrice) {
  const impact = estimateRecoveryImpact(summary, monthlyPrice);
  const hoursSaved = Math.round((impact.estimatedAdminMinutesSaved / 60) * 10) / 10;
  const annualPrice = monthlyPrice * 12;
  const onePercentRecovery = roundMoney(impact.openCashAtRisk * 0.01);
  const annualPaybackMultiple = annualPrice > 0 ? Math.round((onePercentRecovery / annualPrice) * 10) / 10 : 0;
  const breakEvenPercent = impact.openCashAtRisk > 0 ? Math.max(1, Math.ceil(monthlyPrice / Math.max(1, impact.openCashAtRisk) * 100)) : 1;
  const recommendation = impact.openCashAtRisk >= monthlyPrice
    ? `Recovering ${formatMoney(monthlyPrice, 'USD')} from the current open A/R covers one month of CollectCue.`
    : 'Use CollectCue to keep follow-ups consistent before small balances become expensive to chase.';

  return [
    'CollectCue ROI proposal',
    '',
    'Subscription case',
    `Pro price: ${formatMoney(monthlyPrice, 'USD')}/month (${formatMoney(annualPrice, 'USD')}/year)`,
    `Open cash currently tracked: ${formatMoney(impact.openCashAtRisk, 'USD')}`,
    `Overdue cash currently tracked: ${formatMoney(impact.overdueCashAtRisk, 'USD')}`,
    `Estimated admin time saved per cycle: ${impact.estimatedAdminMinutesSaved} minutes (${hoursSaved} hours)`,
    '',
    'Payback math',
    `Break-even capture this month: about ${breakEvenPercent}% of open cash at risk.`,
    `Recovering 1% of tracked open A/R equals ${formatMoney(onePercentRecovery, 'USD')}.`,
    `That is ${annualPaybackMultiple}x the annual subscription price.`,
    '',
    'Recommendation',
    recommendation,
    '',
    'How to use this proposal',
    'Send it with the payment request page or owner weekly report to justify upgrading from manual follow-up to a repeatable collection workflow.'
  ].join('\n');
}

export function buildBuyerEvaluationBrief(invoices: PortfolioInvoice[], now = new Date(), monthlyPrice = defaultMonthlyPrice) {
  const active = invoices.filter((invoice) => invoice.status !== 'paid');
  const summary = summarizePortfolio(active, now);
  const health = scoreARHealth(active, now);
  const actions = buildDailyCollectionActions(active, now);
  const impact = estimateRecoveryImpact(summary, monthlyPrice);
  const topInvoices = [...active]
    .sort((left, right) => buildInvoicePlan(right, now).overdueDays - buildInvoicePlan(left, now).overdueDays)
    .slice(0, 5)
    .map((invoice, index) => {
      const plan = buildInvoicePlan(invoice, now);
      return `${index + 1}. ${invoice.clientName} ${invoice.invoiceNumber}: ${formatMoney(invoice.amount, invoice.currency)}, ${plan.overdueDays} days overdue, risk ${plan.risk}, next: ${plan.nextBestAction}`;
    });

  return [
    'CollectCue buyer evaluation brief',
    `Generated: ${now.toISOString()}`,
    '',
    'What to evaluate in the first 10 minutes',
    '1. Load the demo portfolio or import 3-5 overdue invoices.',
    '2. Export the owner weekly report and one client payment request page.',
    '3. Check whether the daily action list replaces manual reminder tracking.',
    '4. Use the ROI proposal to decide whether one recovered invoice covers the plan.',
    '',
    'Current portfolio signal',
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, 'USD')}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, 'USD')}`,
    `A/R health score: ${health.score}/100 (${health.grade})`,
    `Follow-ups due now: ${actions.length}`,
    '',
    'Subscription case',
    `Plan: CollectCue Pro at ${formatMoney(monthlyPrice, 'USD')}/month`,
    `Break-even invoice amount: ${formatMoney(impact.breakEvenInvoiceAmount, 'USD')}`,
    impact.summary,
    '',
    'Best proof artifacts to send a buyer',
    '- Owner dashboard HTML export',
    '- Client payment request page',
    '- Weekly collections review packet',
    '- CRM task CSV',
    '- Lead sales kit when checkout is not active',
    '',
    'Highest-priority sample accounts',
    ...(topInvoices.length ? topInvoices : ['No active invoices are currently tracked.']),
    '',
    'Go/no-go decision',
    'Upgrade is justified if the workflow saves one missed follow-up, recovers one overdue balance, or gives an owner/bookkeeper a clearer weekly A/R operating packet.'
  ].join('\n');
}

export function buildCollectionsPlaybook(invoices: PortfolioInvoice[], now = new Date(), monthlyPrice = defaultMonthlyPrice) {
  const prioritized = [...invoices].sort((a, b) => buildInvoicePlan(b, now).overdueDays - buildInvoicePlan(a, now).overdueDays);
  const summary = summarizePortfolio(prioritized, now);
  const health = scoreARHealth(prioritized, now);
  const dueActions = buildDailyCollectionActions(prioritized, now);
  const impact = estimateRecoveryImpact(summary, monthlyPrice);
  const topClients = prioritized
    .filter((invoice) => invoice.status !== 'paid')
    .slice(0, 3)
    .map((invoice, index) => {
      const plan = buildInvoicePlan(invoice, now);
      return `${index + 1}. ${invoice.clientName} ${invoice.invoiceNumber}: ${formatMoney(invoice.amount, invoice.currency)}, ${plan.overdueDays} days overdue, next action: ${plan.nextBestAction}`;
    });
  const blocked = prioritized.filter((invoice) => invoice.status !== 'paid' && invoice.dispute);
  const promised = prioritized.filter((invoice) => invoice.status !== 'paid' && invoice.promise);

  return [
    'CollectCue collections playbook',
    '',
    'Operating cadence',
    '1. Review due follow-ups every morning before new client work.',
    '2. Send the oldest overdue reminder first, then call critical accounts.',
    '3. Log every promise date, blocker, and paid/reopen status before ending the day.',
    '4. Export the owner weekly report every Friday for cash-flow review.',
    '',
    'Today snapshot',
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, 'USD')}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, 'USD')}`,
    `A/R health: ${health.grade} (${health.score}/100)`,
    `Due actions today: ${dueActions.length}`,
    `Blocked invoices: ${blocked.length}`,
    `Payment promises: ${promised.length}`,
    '',
    'Escalation rules',
    '- Current: confirm payment path and calendar the next reminder.',
    '- Watch: send a friendly reminder and ask for a payment date.',
    '- Late: send a firm reminder, offer a short payment plan, and prepare a call.',
    '- Critical: call, send final notice, pause new work where appropriate, and escalate unresolved blockers.',
    '',
    'Highest-priority accounts',
    ...(topClients.length ? topClients : ['No open priority accounts.']),
    '',
    'Subscription value',
    `Plan price: ${formatMoney(monthlyPrice, 'USD')}/month`,
    `Estimated admin time saved per cycle: ${impact.estimatedAdminMinutesSaved} minutes`,
    impact.summary,
    '',
    'Use this playbook as the repeatable collections SOP for an owner, assistant, or bookkeeper.'
  ].join('\n');
}

export function buildFirstRunActionPlan(invoices: PortfolioInvoice[], now = new Date(), monthlyPrice = defaultMonthlyPrice) {
  const active = invoices.filter((invoice) => invoice.status !== 'paid');
  const prioritized = [...active].sort((left, right) => buildInvoicePlan(right, now).overdueDays - buildInvoicePlan(left, now).overdueDays);
  const summary = summarizePortfolio(active, now);
  const health = scoreARHealth(active, now);
  const actions = buildDailyCollectionActions(prioritized, now);
  const impact = estimateRecoveryImpact(summary, monthlyPrice);
  const currency = active.find((invoice) => invoice.currency)?.currency || 'USD';
  const topActions = actions.slice(0, 3).map((action, index) => `${index + 1}. ${action.invoice.clientName} ${action.invoice.invoiceNumber}: send "${action.subject}", then ${action.nextBestAction}`);
  const topAccounts = prioritized.slice(0, 5).map((invoice, index) => {
    const plan = buildInvoicePlan(invoice, now);
    const flags = [
      invoice.dispute ? 'open dispute' : '',
      invoice.promise ? 'payment promise' : '',
      plan.risk
    ].filter(Boolean).join(', ');
    return `${index + 1}. ${invoice.clientName} ${invoice.invoiceNumber}: ${formatMoney(invoice.amount, invoice.currency)}, ${plan.overdueDays} days overdue, ${flags}; next: ${plan.nextBestAction}`;
  });

  return [
    'CollectCue first 15-minute action plan',
    '',
    `Generated: ${now.toISOString()}`,
    '',
    'Why this matters now',
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, currency)}`,
    `A/R health: ${health.grade} (${health.score}/100)`,
    `Actions due now: ${actions.length}`,
    '',
    'Minute 0-5: choose the money to chase first',
    ...(topAccounts.length ? topAccounts : ['No open invoices are tracked yet. Import a CSV or load the demo portfolio first.']),
    '',
    'Minute 5-10: send the first batch',
    ...(topActions.length ? topActions : ['No reminders are due today. Export the owner dashboard or import older invoices to build a live queue.']),
    '',
    'Minute 10-15: create the owner proof packet',
    '1. Export the owner dashboard for the cash-at-risk snapshot.',
    '2. Export the client payment request page for the highest-priority account.',
    '3. Export the CRM task CSV if a bookkeeper, assistant, or sales ops teammate will help.',
    '4. Save the workspace backup before switching machines or activating Supabase.',
    '',
    'Subscription decision',
    `Plan price: ${formatMoney(monthlyPrice, currency)}/month`,
    `Break-even recovery: ${formatMoney(impact.breakEvenInvoiceAmount, currency)}`,
    impact.summary,
    'Upgrade is justified if this first run identifies one account to recover, prevents one missed follow-up, or gives an owner a repeatable weekly collections packet.'
  ].join('\n');
}

export function buildLateFeeEstimate(input: InvoiceInput, now = new Date(), monthlyRate = 0.015): LateFeeEstimate {
  const overdue = Math.max(0, daysOverdue(input.dueDate, now));
  const safeMonthlyRate = Math.min(0.1, Math.max(0, monthlyRate));
  const estimatedFee = roundMoney(input.amount * (safeMonthlyRate / 30) * overdue);
  const totalWithFee = roundMoney(input.amount + estimatedFee);
  const percent = Math.round(safeMonthlyRate * 1000) / 10;
  const amount = formatMoney(input.amount, input.currency);
  const fee = formatMoney(estimatedFee, input.currency);
  const total = formatMoney(totalWithFee, input.currency);

  return {
    invoiceNumber: input.invoiceNumber,
    clientName: input.clientName,
    overdueDays: overdue,
    monthlyRate: safeMonthlyRate,
    estimatedFee,
    totalWithFee,
    currency: input.currency,
    message: [
      `CollectCue late-fee estimate for invoice ${input.invoiceNumber}`,
      '',
      `Client: ${input.clientName}`,
      `Original balance: ${amount}`,
      `Days overdue: ${overdue}`,
      `Monthly rate used: ${percent}%`,
      `Estimated late fee: ${fee}`,
      `Estimated total with fee: ${total}`,
      '',
      'Confirm your contract terms and local rules before charging or communicating late fees. This estimate is for workflow planning only and is not legal, accounting, or debt-collection advice.'
    ].join('\n')
  };
}

export function buildPaymentPlanSchedule(invoices: PortfolioInvoice[], now = new Date(), depositRatio = 0.4): PaymentPlanScheduleRow[] {
  const depositDueDate = localDateKey(addCalendarDays(now, 2));
  const firstInstallmentDueDate = localDateKey(addCalendarDays(now, 16));
  const secondInstallmentDueDate = localDateKey(addCalendarDays(now, 30));
  const finalInstallmentDueDate = localDateKey(addCalendarDays(now, 44));

  return invoices
    .filter((invoice) => invoice.status !== 'paid' && daysOverdue(invoice.dueDate, now) > 0)
    .map((invoice) => {
      const depositAmount = roundMoney(invoice.amount * depositRatio);
      const remaining = roundMoney(invoice.amount - depositAmount);
      const firstInstallmentAmount = roundMoney(remaining / 3);
      const secondInstallmentAmount = roundMoney(remaining / 3);
      const finalInstallmentAmount = roundMoney(remaining - firstInstallmentAmount - secondInstallmentAmount);
      const overdue = daysOverdue(invoice.dueDate, now);

      return {
        clientName: invoice.clientName,
        clientEmail: invoice.clientEmail,
        invoiceNumber: invoice.invoiceNumber,
        amount: invoice.amount,
        currency: invoice.currency || 'USD',
        depositAmount,
        firstInstallmentAmount,
        secondInstallmentAmount,
        finalInstallmentAmount,
        depositDueDate,
        firstInstallmentDueDate,
        secondInstallmentDueDate,
        finalInstallmentDueDate,
        daysOverdue: overdue,
        recommendation: overdue >= 28 ? 'Offer plan only with written acceptance and pause new work until deposit clears.' : 'Offer plan if full payment is not possible this week.'
      };
    })
    .sort((left, right) => {
      const overdueDelta = right.daysOverdue - left.daysOverdue;
      if (overdueDelta) return overdueDelta;
      return right.amount - left.amount;
    });
}

export function buildPaymentPlanScheduleCsv(invoices: PortfolioInvoice[], now = new Date()) {
  const header = 'client_name,client_email,invoice_number,amount,currency,deposit_amount,deposit_due_date,installment_1_amount,installment_1_due_date,installment_2_amount,installment_2_due_date,final_installment_amount,final_installment_due_date,days_overdue,recommendation';
  const rows = buildPaymentPlanSchedule(invoices, now).map((row) => [
    row.clientName,
    row.clientEmail,
    row.invoiceNumber,
    String(row.amount),
    row.currency,
    String(row.depositAmount),
    row.depositDueDate,
    String(row.firstInstallmentAmount),
    row.firstInstallmentDueDate,
    String(row.secondInstallmentAmount),
    row.secondInstallmentDueDate,
    String(row.finalInstallmentAmount),
    row.finalInstallmentDueDate,
    String(row.daysOverdue),
    row.recommendation
  ].map(csvEscape).join(','));

  return [header, ...rows].join('\n');
}

export function buildPromiseLedger(invoices: PortfolioInvoice[]) {
  const promisedInvoices = invoices
    .filter((invoice) => invoice.status !== 'paid' && invoice.promise && (invoice.promise.promisedDate || invoice.promise.note))
    .sort((left, right) => (left.promise?.promisedDate || '').localeCompare(right.promise?.promisedDate || ''));

  if (!promisedInvoices.length) return 'CollectCue payment promise ledger\n\nNo open payment promises are currently tracked.';

  return [
    'CollectCue payment promise ledger',
    '',
    ...promisedInvoices.flatMap((invoice, index) => [
      `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}`,
      `Amount: ${formatMoney(invoice.amount, invoice.currency)}`,
      `Promised date: ${invoice.promise?.promisedDate || 'not set'}`,
      `Promise note: ${invoice.promise?.note || 'not set'}`,
      `Logged: ${invoice.promise?.createdAt || 'not set'}`,
      `Next action: ${nextBestAction(classifyRisk(daysOverdue(invoice.dueDate)))}`,
      ''
    ])
  ].join('\n').trim();
}

export function buildDisputeLedger(invoices: PortfolioInvoice[]) {
  const disputedInvoices = invoices
    .filter((invoice) => invoice.status !== 'paid' && invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep))
    .sort((left, right) => daysOverdue(right.dueDate) - daysOverdue(left.dueDate));

  if (!disputedInvoices.length) return 'CollectCue dispute ledger\n\nNo open invoice disputes are currently tracked.';

  return [
    'CollectCue dispute ledger',
    '',
    ...disputedInvoices.flatMap((invoice, index) => [
      `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}`,
      `Amount: ${formatMoney(invoice.amount, invoice.currency)}`,
      `Dispute reason: ${invoice.dispute?.reason || 'not set'}`,
      `Owner: ${invoice.dispute?.owner || 'not set'}`,
      `Next step: ${invoice.dispute?.nextStep || 'not set'}`,
      `Logged: ${invoice.dispute?.createdAt || 'not set'}`,
      `Next action: ${nextBestAction(classifyRisk(daysOverdue(invoice.dueDate)))}`,
      ''
    ])
  ].join('\n').trim();
}

export function summarizeClientAccounts(invoices: PortfolioInvoice[], now = new Date()): ClientAccountSummary[] {
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };
  const summaries = new Map<string, ClientAccountSummary>();

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .forEach((invoice) => {
      const key = invoice.clientEmail.toLowerCase() || invoice.clientName.toLowerCase();
      const overdue = daysOverdue(invoice.dueDate, now);
      const risk = classifyRisk(overdue);
      const current = summaries.get(key) ?? {
        clientName: invoice.clientName,
        clientEmail: invoice.clientEmail,
        invoiceCount: 0,
        openTotal: 0,
        overdueTotal: 0,
        highestRisk: risk,
        nextBestAction: nextBestAction(risk)
      };
      current.invoiceCount += 1;
      current.openTotal += invoice.amount;
      if (overdue > 0) current.overdueTotal += invoice.amount;
      if (riskRank[risk] > riskRank[current.highestRisk]) {
        current.highestRisk = risk;
        current.nextBestAction = nextBestAction(risk);
      }
      summaries.set(key, current);
    });

  return [...summaries.values()].sort((left, right) => {
    const overdueDelta = right.overdueTotal - left.overdueTotal;
    if (overdueDelta) return overdueDelta;
    return right.openTotal - left.openTotal;
  });
}

export function buildClientRiskRegister(invoices: PortfolioInvoice[], now = new Date()): ClientRiskRegisterRow[] {
  const riskRank: Record<InvoicePlan['risk'], number> = { critical: 4, late: 3, watch: 2, current: 1 };
  const rows = new Map<string, ClientRiskRegisterRow>();
  const today = startOfDay(now).toISOString().slice(0, 10);

  invoices
    .filter((invoice) => invoice.status !== 'paid')
    .forEach((invoice) => {
      const key = invoice.clientEmail.toLowerCase() || invoice.clientName.toLowerCase();
      const overdue = daysOverdue(invoice.dueDate, now);
      const risk = classifyRisk(overdue);
      const missedPromise = invoice.promise?.promisedDate && invoice.promise.promisedDate < today ? 1 : 0;
      const openDispute = invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep) ? 1 : 0;
      const current = rows.get(key) ?? {
        clientName: invoice.clientName,
        clientEmail: invoice.clientEmail,
        invoiceCount: 0,
        openTotal: 0,
        overdueTotal: 0,
        highestRisk: risk,
        missedPromises: 0,
        openDisputes: 0,
        nextBestAction: nextBestAction(risk),
        riskReason: ''
      };

      current.invoiceCount += 1;
      current.openTotal += invoice.amount;
      if (overdue > 0) current.overdueTotal += invoice.amount;
      current.missedPromises += missedPromise;
      current.openDisputes += openDispute;
      if (riskRank[risk] > riskRank[current.highestRisk]) {
        current.highestRisk = risk;
        current.nextBestAction = nextBestAction(risk);
      }

      rows.set(key, current);
    });

  return [...rows.values()]
    .map((row) => {
      const reasons = [
        row.openDisputes > 0 ? `${row.openDisputes} open dispute${row.openDisputes === 1 ? '' : 's'}` : '',
        row.missedPromises > 0 ? `${row.missedPromises} missed promise${row.missedPromises === 1 ? '' : 's'}` : '',
        row.highestRisk === 'critical' ? 'critical aging' : '',
        row.highestRisk === 'late' ? 'late aging' : '',
        row.highestRisk === 'watch' ? 'watch-list aging' : '',
        row.overdueTotal > 0 ? `${formatMoney(row.overdueTotal, 'USD')} overdue` : 'current account'
      ].filter(Boolean);

      return {
        ...row,
        riskReason: reasons.join('; ')
      };
    })
    .sort((left, right) => {
      const leftBlockers = left.openDisputes + left.missedPromises;
      const rightBlockers = right.openDisputes + right.missedPromises;
      const riskDelta = riskRank[right.highestRisk] - riskRank[left.highestRisk];
      if (riskDelta) return riskDelta;
      const blockerDelta = rightBlockers - leftBlockers;
      if (blockerDelta) return blockerDelta;
      const overdueDelta = right.overdueTotal - left.overdueTotal;
      if (overdueDelta) return overdueDelta;
      return right.openTotal - left.openTotal;
    });
}

export function buildClientRiskRegisterCsv(invoices: PortfolioInvoice[], now = new Date()) {
  const header = 'client_name,client_email,invoice_count,open_total,overdue_total,highest_risk,missed_promises,open_disputes,next_action,risk_reason';
  const rows = buildClientRiskRegister(invoices, now).map((row) => [
    row.clientName,
    row.clientEmail,
    String(row.invoiceCount),
    String(row.openTotal),
    String(row.overdueTotal),
    row.highestRisk,
    String(row.missedPromises),
    String(row.openDisputes),
    row.nextBestAction,
    row.riskReason
  ].map(csvEscape).join(','));

  return [header, ...rows].join('\n');
}

export function buildClientStatementsHtml(invoices: PortfolioInvoice[], now = new Date()) {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const grouped = new Map<string, PortfolioInvoice[]>();
  openInvoices.forEach((invoice) => {
    const key = invoice.clientEmail.toLowerCase() || invoice.clientName.toLowerCase();
    grouped.set(key, [...(grouped.get(key) ?? []), invoice]);
  });

  const generatedDate = localDateKey(now);
  const sections = [...grouped.values()].map((clientInvoices) => {
    const first = clientInvoices[0];
    const sorted = [...clientInvoices].sort((left, right) => daysOverdue(right.dueDate, now) - daysOverdue(left.dueDate, now));
    const currency = first.currency || 'USD';
    const openTotal = sorted.reduce((sum, invoice) => sum + invoice.amount, 0);
    const overdueTotal = sorted.filter((invoice) => daysOverdue(invoice.dueDate, now) > 0).reduce((sum, invoice) => sum + invoice.amount, 0);
    const rows = sorted.map((invoice) => {
      const overdue = daysOverdue(invoice.dueDate, now);
      const status = overdue > 0 ? `${overdue} days overdue` : 'Current';
      return `<tr><td>${htmlEscape(invoice.invoiceNumber)}</td><td>${htmlEscape(invoice.dueDate)}</td><td>${htmlEscape(invoice.workDescription)}</td><td>${htmlEscape(status)}</td><td>${htmlEscape(formatMoney(invoice.amount, invoice.currency))}</td></tr>`;
    }).join('');

    return `<section>
      <h2>${htmlEscape(first.clientName)}</h2>
      <p>${htmlEscape(first.clientEmail)}</p>
      <div class="summary"><strong>Open total:</strong> ${htmlEscape(formatMoney(openTotal, currency))} <strong>Overdue:</strong> ${htmlEscape(formatMoney(overdueTotal, currency))}</div>
      <table>
        <thead><tr><th>Invoice</th><th>Due date</th><th>Description</th><th>Status</th><th>Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CollectCue client statements</title>
  <style>
    body{font-family:Inter,Arial,sans-serif;color:#17211b;margin:0;background:#f6f7f4;padding:32px}
    main{max-width:980px;margin:0 auto;background:#fff;border:1px solid #dfe5dc;border-radius:8px;padding:28px}
    h1{margin:0 0 8px;font-size:28px} h2{margin:28px 0 4px;font-size:20px}
    p{color:#4d5b66}.summary{margin:12px 0;padding:12px;background:#f6f7f4;border-radius:6px;display:flex;gap:18px;flex-wrap:wrap}
    table{width:100%;border-collapse:collapse;margin-top:12px} th,td{text-align:left;border-bottom:1px solid #dfe5dc;padding:10px;font-size:14px;vertical-align:top}
    th{font-size:12px;text-transform:uppercase;color:#4d5b66}
    @media(max-width:700px){body{padding:14px}main{padding:18px}table{display:block;overflow-x:auto}}
  </style>
</head>
<body>
  <main>
    <h1>Client statements</h1>
    <p>Generated ${htmlEscape(generatedDate)}. This operational statement summarizes open invoices currently tracked in CollectCue.</p>
    ${sections || '<p>No open client statements are currently available.</p>'}
  </main>
</body>
</html>`;
}

export function buildClientPaymentRequestHtml(invoices: PortfolioInvoice[], now = new Date()) {
  const openInvoices = invoices
    .filter((invoice) => invoice.status !== 'paid')
    .sort((left, right) => daysOverdue(right.dueDate, now) - daysOverdue(left.dueDate, now) || right.amount - left.amount);
  const generatedDate = localDateKey(now);
  const currency = openInvoices[0]?.currency || 'USD';
  const openTotal = openInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdueTotal = openInvoices.filter((invoice) => daysOverdue(invoice.dueDate, now) > 0).reduce((sum, invoice) => sum + invoice.amount, 0);

  const rows = openInvoices.map((invoice) => {
    const plan = buildInvoicePlan(invoice, now);
    const payment = invoice.paymentLink
      ? `<a href="${htmlEscape(invoice.paymentLink)}">Pay invoice</a>`
      : 'Use the payment instructions on your invoice or reply to confirm the payment method.';
    const promise = invoice.promise?.promisedDate || invoice.promise?.note
      ? `<p><strong>Payment promise:</strong> ${htmlEscape(invoice.promise.promisedDate || 'date not set')} - ${htmlEscape(invoice.promise.note || 'confirm timing')}</p>`
      : '';
    const dispute = invoice.dispute?.reason || invoice.dispute?.nextStep
      ? `<p><strong>Open blocker:</strong> ${htmlEscape(invoice.dispute.reason || 'not specified')} ${invoice.dispute.nextStep ? `Next step: ${htmlEscape(invoice.dispute.nextStep)}` : ''}</p>`
      : '';

    return `<article class="invoice">
      <div>
        <h2>${htmlEscape(invoice.clientName)} - ${htmlEscape(invoice.invoiceNumber)}</h2>
        <p>${htmlEscape(invoice.workDescription)}. Due ${htmlEscape(invoice.dueDate)}.</p>
        <p><strong>Status:</strong> ${htmlEscape(plan.riskLabel)}. <strong>Next action:</strong> ${htmlEscape(plan.nextBestAction)}</p>
        ${promise}
        ${dispute}
      </div>
      <div class="amount">
        <strong>${htmlEscape(formatMoney(invoice.amount, invoice.currency))}</strong>
        <span>${payment}</span>
      </div>
    </article>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Payment request</title>
  <style>
    body{font-family:Inter,Arial,sans-serif;color:#17211b;margin:0;background:#f6f7f4;padding:28px}
    main{max-width:920px;margin:0 auto;background:#fff;border:1px solid #dfe5dc;border-radius:8px;padding:28px}
    h1{margin:0 0 8px;font-size:30px} h2{margin:0 0 6px;font-size:18px}
    p{color:#4d5b66;line-height:1.5}.summary{display:grid;gap:10px;grid-template-columns:repeat(3,minmax(0,1fr));margin:18px 0}
    .metric{border:1px solid #dfe5dc;background:#f6f7f4;border-radius:6px;padding:12px}.metric span{display:block;color:#4d5b66;font-size:12px;font-weight:700;text-transform:uppercase}.metric strong{display:block;margin-top:4px;font-size:18px}
    .invoice{display:grid;grid-template-columns:1fr 190px;gap:18px;border-top:1px solid #dfe5dc;padding:18px 0}.amount{text-align:right}.amount strong{display:block;font-size:20px;margin-bottom:8px}.amount a{display:inline-block;background:#235241;color:#fff;text-decoration:none;padding:10px 12px;border-radius:6px;font-weight:700}
    @media(max-width:720px){body{padding:14px}main{padding:18px}.summary{grid-template-columns:1fr}.invoice{grid-template-columns:1fr}.amount{text-align:left}}
  </style>
</head>
<body>
  <main>
    <h1>Payment request</h1>
    <p>Generated ${htmlEscape(generatedDate)}. Please review the open invoice details below and reply with payment confirmation or any blocker that needs resolution.</p>
    <div class="summary">
      <div class="metric"><span>Open invoices</span><strong>${openInvoices.length}</strong></div>
      <div class="metric"><span>Open total</span><strong>${htmlEscape(formatMoney(openTotal, currency))}</strong></div>
      <div class="metric"><span>Overdue total</span><strong>${htmlEscape(formatMoney(overdueTotal, currency))}</strong></div>
    </div>
    ${rows || '<p>No open invoices are currently tracked.</p>'}
  </main>
</body>
</html>`;
}

export function scoreARHealth(invoices: PortfolioInvoice[], now = new Date()): ARHealthScore {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const openTotal = openInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdueTotal = openInvoices
    .filter((invoice) => daysOverdue(invoice.dueDate, now) > 0)
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdueRatio = openTotal > 0 ? overdueTotal / openTotal : 0;
  const dueFollowUps = buildDailyCollectionActions(openInvoices, now).length;
  const brokenPromises = openInvoices.filter((invoice) => invoice.promise?.promisedDate && invoice.promise.promisedDate < startOfDay(now).toISOString().slice(0, 10)).length;
  const disputedInvoices = openInvoices.filter((invoice) => invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep)).length;
  const criticalInvoices = openInvoices.filter((invoice) => classifyRisk(daysOverdue(invoice.dueDate, now)) === 'critical').length;
  const lateInvoices = openInvoices.filter((invoice) => classifyRisk(daysOverdue(invoice.dueDate, now)) === 'late').length;

  const penalty = Math.min(25, Math.round(overdueRatio * 25))
    + Math.min(24, criticalInvoices * 12)
    + Math.min(18, lateInvoices * 6)
    + Math.min(16, dueFollowUps * 4)
    + Math.min(30, brokenPromises * 15)
    + Math.min(20, disputedInvoices * 10);
  const score = Math.max(0, 100 - penalty);
  const grade: ARHealthScore['grade'] = score >= 85 ? 'strong' : score >= 70 ? 'watch' : score >= 50 ? 'at_risk' : 'urgent';
  const recommendations = [
    dueFollowUps > 0 ? `Send ${dueFollowUps} follow-up${dueFollowUps === 1 ? '' : 's'} due now.` : 'Keep scheduled reminders ready before invoices age.',
    brokenPromises > 0 ? `Escalate ${brokenPromises} missed payment promise${brokenPromises === 1 ? '' : 's'} today.` : 'Log every payment promise so missed dates are visible.',
    disputedInvoices > 0 ? `Resolve ${disputedInvoices} invoice dispute${disputedInvoices === 1 ? '' : 's'} blocking payment.` : 'Track disputes before they disappear into email threads.',
    criticalInvoices > 0 ? `Prioritize ${criticalInvoices} critical invoice${criticalInvoices === 1 ? '' : 's'} before lower-risk accounts.` : 'Review the queue weekly to prevent critical aging.'
  ];

  return {
    score,
    grade,
    overdueRatio,
    dueFollowUps,
    brokenPromises,
    disputedInvoices,
    criticalInvoices,
    summary: arHealthSummary(grade),
    recommendations
  };
}

export function buildARHealthBrief(invoices: PortfolioInvoice[], now = new Date()) {
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const actions = buildDailyCollectionActions(invoices, now);
  const clients = summarizeClientAccounts(invoices, now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const missedPromises = invoices
    .filter((invoice) => invoice.status !== 'paid' && invoice.promise?.promisedDate && invoice.promise.promisedDate < startOfDay(now).toISOString().slice(0, 10))
    .sort((left, right) => (left.promise?.promisedDate || '').localeCompare(right.promise?.promisedDate || ''));
  const disputes = invoices
    .filter((invoice) => invoice.status !== 'paid' && invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep))
    .sort((left, right) => daysOverdue(right.dueDate, now) - daysOverdue(left.dueDate, now));

  return [
    'CollectCue A/R health brief',
    `Generated: ${startOfDay(now).toISOString().slice(0, 10)}`,
    '',
    `Score: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    health.summary,
    '',
    'Portfolio',
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, currency)}`,
    `Critical invoices: ${summary.criticalCount}`,
    `Next follow-up date: ${summary.nextFollowUpDate || 'today'}`,
    '',
    'Recommended actions',
    ...health.recommendations.map((recommendation) => `- ${recommendation}`),
    '',
    'Due follow-ups',
    ...(actions.length ? actions.slice(0, 8).map((action, index) => `${index + 1}. ${action.invoice.clientName} - ${action.invoice.invoiceNumber}: ${action.stage}; ${action.nextBestAction}`) : ['No follow-ups are due today.']),
    '',
    'Highest-risk clients',
    ...(clients.length ? clients.slice(0, 8).map((client, index) => `${index + 1}. ${client.clientName}: ${formatMoney(client.overdueTotal, currency)} overdue across ${client.invoiceCount} open invoice${client.invoiceCount === 1 ? '' : 's'}; ${client.nextBestAction}`) : ['No open client accounts are currently tracked.']),
    '',
    'Missed payment promises',
    ...(missedPromises.length ? missedPromises.map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: promised ${invoice.promise?.promisedDate}; ${invoice.promise?.note || 'no note'}`) : ['No missed payment promises are currently tracked.']),
    '',
    'Open disputes',
    ...(disputes.length ? disputes.map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: ${invoice.dispute?.reason || 'no reason'}; owner ${invoice.dispute?.owner || 'not set'}; next ${invoice.dispute?.nextStep || 'not set'}`) : ['No open invoice disputes are currently tracked.'])
  ].join('\n');
}

export function buildARKpiScorecard(invoices: PortfolioInvoice[], now = new Date()): ARKpiScorecard {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const summary = summarizePortfolio(openInvoices, now);
  const health = scoreARHealth(openInvoices, now);
  const forecast = buildCashForecast(openInvoices, now);
  const blockedCash = forecast.filter((row) => row.confidence === 'blocked').reduce((sum, row) => sum + row.amount, 0);
  const promisedCash = forecast.filter((row) => row.confidence === 'promised').reduce((sum, row) => sum + row.amount, 0);
  const overdueRatio = summary.openTotal > 0 ? summary.overdueTotal / summary.openTotal : 0;
  const weightedOverdue = openInvoices.reduce((sum, invoice) => sum + Math.max(0, daysOverdue(invoice.dueDate, now)) * invoice.amount, 0);
  const dsoProxyDays = summary.openTotal > 0 ? Math.round(weightedOverdue / summary.openTotal) : 0;
  const topPriority = health.recommendations[0] || 'Keep invoices current with scheduled reminders.';
  const generatedDate = localDateKey(now);
  const currency = openInvoices[0]?.currency || 'USD';
  const scorecardText = [
    'CollectCue A/R KPI scorecard',
    `Generated: ${generatedDate}`,
    '',
    `A/R health: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    `Open invoices: ${summary.invoiceCount}`,
    `Open A/R: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue A/R: ${formatMoney(summary.overdueTotal, currency)}`,
    `Overdue ratio: ${Math.round(overdueRatio * 100)}%`,
    `DSO proxy: ${dsoProxyDays} weighted overdue day${dsoProxyDays === 1 ? '' : 's'}`,
    `Blocked cash: ${formatMoney(blockedCash, currency)}`,
    `Promised cash: ${formatMoney(promisedCash, currency)}`,
    '',
    'Owner action',
    topPriority,
    '',
    'Notes',
    'DSO proxy is a weighted overdue-days measure for the invoices currently tracked in CollectCue, not a full accounting DSO calculation.'
  ].join('\n');

  return {
    generatedDate,
    invoiceCount: summary.invoiceCount,
    openTotal: summary.openTotal,
    overdueTotal: summary.overdueTotal,
    blockedCash,
    promisedCash,
    overdueRatio,
    dsoProxyDays,
    healthScore: health.score,
    healthGrade: health.grade,
    topPriority,
    summary: `${summary.invoiceCount} open invoice${summary.invoiceCount === 1 ? '' : 's'}; ${Math.round(overdueRatio * 100)}% overdue; health score ${health.score}/100.`,
    scorecardText
  };
}

export function buildAssistantHandoffSop(invoices: PortfolioInvoice[], now = new Date()): AssistantHandoffSop {
  const today = localDateKey(now);
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const actions = buildDailyCollectionActions(invoices, now);
  const callRows = buildClientRiskRegister(invoices, now)
    .filter((row) => row.highestRisk === 'critical' || row.openDisputes > 0 || row.missedPromises > 0)
    .slice(0, 8);
  const blocked = openInvoices.filter((invoice) => invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep));
  const promised = openInvoices.filter((invoice) => invoice.promise && (invoice.promise.promisedDate || invoice.promise.note));
  const overdueTotal = openInvoices.reduce((sum, invoice) => sum + (daysOverdue(invoice.dueDate, now) > 0 ? invoice.amount : 0), 0);
  const currency = openInvoices[0]?.currency || 'USD';
  const summary = `${actions.length} due action${actions.length === 1 ? '' : 's'}, ${callRows.length} priority call${callRows.length === 1 ? '' : 's'}, ${blocked.length} blocker${blocked.length === 1 ? '' : 's'}, and ${promised.length} payment promise${promised.length === 1 ? '' : 's'} ready for assistant handoff.`;

  const sopText = [
    'CollectCue assistant handoff SOP',
    `Generated: ${today}`,
    '',
    'Queue summary',
    `Open invoices: ${openInvoices.length}`,
    `Overdue exposure: ${formatMoney(overdueTotal, currency)}`,
    `Daily actions due: ${actions.length}`,
    `Priority calls: ${callRows.length}`,
    `Blocked invoices: ${blocked.length}`,
    `Payment promises: ${promised.length}`,
    '',
    'Morning checklist',
    '1. Send due follow-up emails from the Daily collection actions list.',
    '2. Call priority clients with critical aging, disputes, or missed promises.',
    '3. Update every payment promise with a promised date and note.',
    '4. Assign every dispute to an owner with the next resolution step.',
    '5. Mark paid invoices as paid and export an updated owner report.',
    '',
    'Due follow-ups',
    ...(actions.length ? actions.slice(0, 10).map((action, index) => `${index + 1}. ${action.invoice.clientName} - ${action.invoice.invoiceNumber}: ${action.stage}; send by ${action.recommendedSendDate}; ${action.subject}`) : ['No follow-up emails are due today.']),
    '',
    'Priority calls',
    ...(callRows.length ? callRows.map((row, index) => `${index + 1}. ${row.clientName}: ${formatMoney(row.overdueTotal, currency)} overdue; ${row.riskReason}; next action: ${row.nextBestAction}`) : ['No priority calls are queued.']),
    '',
    'Blockers to resolve',
    ...(blocked.length ? blocked.slice(0, 10).map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: owner ${invoice.dispute?.owner || 'unassigned'}; ${invoice.dispute?.nextStep || invoice.dispute?.reason || 'confirm blocker and next step'}`) : ['No open blockers are tracked.']),
    '',
    'Promise follow-up',
    ...(promised.length ? promised.slice(0, 10).map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: promised ${invoice.promise?.promisedDate || 'date not set'}; ${invoice.promise?.note || 'confirm payment timing'}`) : ['No payment promises are tracked.'])
  ].join('\n');

  return {
    generatedDate: today,
    openInvoiceCount: openInvoices.length,
    dueActionCount: actions.length,
    callCount: callRows.length,
    blockedCount: blocked.length,
    promisedCount: promised.length,
    summary,
    sopText
  };
}

export function buildOwnerWeeklyReport(invoices: PortfolioInvoice[], now = new Date()) {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const actions = buildDailyCollectionActions(invoices, now);
  const clients = summarizeClientAccounts(invoices, now);
  const forecast = buildCashForecast(invoices, now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const forecastThisMonth = forecast
    .filter((row) => row.confidence !== 'blocked' && row.expectedDate.slice(0, 7) === localDateKey(now).slice(0, 7))
    .reduce((sum, row) => sum + row.amount, 0);
  const blockedCash = forecast
    .filter((row) => row.confidence === 'blocked')
    .reduce((sum, row) => sum + row.amount, 0);

  return [
    'CollectCue owner weekly report',
    `Generated: ${localDateKey(now)}`,
    '',
    'Executive summary',
    `A/R health: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    `Open invoices: ${openInvoices.length}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, currency)}`,
    `Expected this month: ${formatMoney(forecastThisMonth, currency)}`,
    `Blocked cash: ${formatMoney(blockedCash, currency)}`,
    '',
    'This week focus',
    ...health.recommendations.map((recommendation) => `- ${recommendation}`),
    '',
    'Cash forecast',
    ...(forecast.length ? forecast.slice(0, 10).map((row, index) => `${index + 1}. ${row.clientName} - ${row.invoiceNumber}: ${formatMoney(row.amount, row.currency)}; ${row.confidence.replace('_', ' ')}; ${row.expectedDate}; ${row.reason}`) : ['No open cash forecast rows.']),
    '',
    'Due collection actions',
    ...(actions.length ? actions.slice(0, 10).map((action, index) => `${index + 1}. ${action.invoice.clientName} - ${action.invoice.invoiceNumber}: ${action.stage}; ${action.nextBestAction}`) : ['No follow-ups are due today.']),
    '',
    'Highest-risk clients',
    ...(clients.length ? clients.slice(0, 10).map((client, index) => `${index + 1}. ${client.clientName}: ${formatMoney(client.overdueTotal, currency)} overdue; ${client.highestRisk}; ${client.nextBestAction}`) : ['No open client accounts are currently tracked.']),
    '',
    'Payment activation',
    'Live checkout remains blocked until Stripe credentials or STRIPE_PAYMENT_LINK_URL are configured.'
  ].join('\n');
}

export function buildWeeklyReviewPacket(invoices: PortfolioInvoice[], now = new Date(), monthlyPrice = defaultMonthlyPrice) {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const actions = buildDailyCollectionActions(invoices, now);
  const clients = summarizeClientAccounts(invoices, now);
  const forecast = buildCashForecast(invoices, now);
  const recovery = estimateRecoveryImpact(summary, monthlyPrice);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const generatedDate = localDateKey(now);
  const currentMonth = generatedDate.slice(0, 7);
  const expectedThisMonth = forecast
    .filter((row) => row.confidence !== 'blocked' && row.expectedDate.slice(0, 7) === currentMonth)
    .reduce((sum, row) => sum + row.amount, 0);
  const blockedCash = forecast
    .filter((row) => row.confidence === 'blocked')
    .reduce((sum, row) => sum + row.amount, 0);
  const promisedCash = forecast
    .filter((row) => row.confidence === 'promised')
    .reduce((sum, row) => sum + row.amount, 0);
  const overdueClients = clients.filter((client) => client.overdueTotal > 0);
  const nextWeekActions = forecast
    .filter((row) => {
      const expected = new Date(`${row.expectedDate}T00:00:00`);
      const start = new Date(`${generatedDate}T00:00:00`);
      const end = new Date(start);
      end.setDate(end.getDate() + 7);
      return expected >= start && expected <= end;
    })
    .slice(0, 10);

  return [
    'CollectCue weekly collections review packet',
    `Generated: ${generatedDate}`,
    '',
    'Owner summary',
    `A/R health: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    `Open invoices: ${openInvoices.length}`,
    `Open cash: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash: ${formatMoney(summary.overdueTotal, currency)}`,
    `Expected this month: ${formatMoney(expectedThisMonth, currency)}`,
    `Promised cash: ${formatMoney(promisedCash, currency)}`,
    `Blocked cash: ${formatMoney(blockedCash, currency)}`,
    '',
    'What changed this week',
    `- ${actions.length} collection action${actions.length === 1 ? '' : 's'} are due now.`,
    `- ${overdueClients.length} client account${overdueClients.length === 1 ? '' : 's'} currently carry overdue exposure.`,
    `- ${forecast.length} forecast row${forecast.length === 1 ? '' : 's'} show expected, promised, follow-up-dependent, or blocked cash.`,
    '',
    'Next-week operating plan',
    ...(nextWeekActions.length
      ? nextWeekActions.map((row, index) => `${index + 1}. ${row.expectedDate}: ${row.clientName} - ${row.invoiceNumber}; ${formatMoney(row.amount, row.currency)}; ${row.confidence.replace('_', ' ')}; ${row.reason}`)
      : ['No dated cash events are forecasted for the next seven days. Use the due-action list to keep current invoices moving.']),
    '',
    'Priority owner decisions',
    ...(health.recommendations.length ? health.recommendations.map((recommendation) => `- ${recommendation}`) : ['- Keep invoices current with scheduled reminders and update the queue after every payment.']),
    ...(blockedCash > 0 ? [`- Assign an owner to unblock ${formatMoney(blockedCash, currency)} before sending more standard reminders.`] : []),
    ...(promisedCash > 0 ? [`- Confirm promised payments totaling ${formatMoney(promisedCash, currency)} before escalating those accounts.`] : []),
    '',
    'Top client accounts',
    ...(clients.length
      ? clients.slice(0, 8).map((client, index) => `${index + 1}. ${client.clientName}: ${formatMoney(client.openTotal, currency)} open; ${formatMoney(client.overdueTotal, currency)} overdue; ${client.highestRisk}; ${client.nextBestAction}`)
      : ['No open client accounts are currently tracked.']),
    '',
    'Renewal and value note',
    `${recovery.summary} At ${formatMoney(monthlyPrice, currency)}/month, CollectCue only needs to help recover ${formatMoney(monthlyPrice, currency)} in otherwise delayed cash to cover the subscription.`,
    '',
    'Closeout checklist',
    '1. Send every due follow-up or export the mail-merge CSV.',
    '2. Call the highest-risk accounts before sending final notices.',
    '3. Update payment promises, disputes, and paid/reopen status.',
    '4. Export the owner dashboard or this packet for the weekly record.',
    '5. Activate Stripe billing when a live Payment Link or Checkout credentials are available.'
  ].join('\n');
}

export function buildHandoffBundle(invoices: PortfolioInvoice[], now = new Date(), monthlyPrice = defaultMonthlyPrice) {
  const generatedDate = localDateKey(now);
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const actions = buildDailyCollectionActions(invoices, now);
  const callList = buildCollectionsCallListCsv(invoices, now).split('\n').slice(0, 7);
  const forecast = buildCashForecast(invoices, now);
  const compliance = buildComplianceReview(invoices, now);
  const assistant = buildAssistantHandoffSop(invoices, now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const nextSteps = [
    actions.length ? `Send or assign ${actions.length} due follow-up${actions.length === 1 ? '' : 's'} today.` : 'No follow-up emails are due today.',
    compliance.disputeHoldCount ? `Resolve ${compliance.disputeHoldCount} dispute hold${compliance.disputeHoldCount === 1 ? '' : 's'} before escalating.` : 'No dispute holds are currently blocking escalation.',
    compliance.missedPromiseCount ? `Call ${compliance.missedPromiseCount} missed payment promise${compliance.missedPromiseCount === 1 ? '' : 's'} before sending final-notice language.` : 'No missed payment promises are currently tracked.',
    `Use the weekly packet to show ${formatMoney(summary.openTotal, currency)} open cash and ${formatMoney(summary.overdueTotal, currency)} overdue exposure.`
  ];

  return [
    'CollectCue owner/bookkeeper handoff bundle',
    `Generated: ${generatedDate}`,
    '',
    'How to use this bundle',
    'Send this to the owner, bookkeeper, operations assistant, or collections helper after importing invoices. It combines the daily work queue, compliance review, cash forecast, and renewal value note in one artifact.',
    '',
    'Executive snapshot',
    `A/R health: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash: ${formatMoney(summary.overdueTotal, currency)}`,
    `Critical invoices: ${summary.criticalCount}`,
    `Compliance review level: ${compliance.reviewLevel}`,
    `Plan value anchor: ${formatMoney(monthlyPrice, currency)}/month needs one small recovered payment to break even.`,
    '',
    'Immediate next steps',
    ...nextSteps.map((step, index) => `${index + 1}. ${step}`),
    '',
    'Daily work queue',
    ...(actions.length
      ? actions.slice(0, 10).map((action, index) => `${index + 1}. ${action.invoice.clientName} - ${action.invoice.invoiceNumber}: ${action.stage}; ${action.subject}; next: ${action.nextBestAction}`)
      : ['No follow-up emails are due today.']),
    '',
    'Priority call list preview',
    ...(callList.length > 1 ? callList.map((row) => `- ${row}`) : ['No priority call-list rows are currently queued.']),
    '',
    'Cash forecast preview',
    ...(forecast.length
      ? forecast.slice(0, 8).map((row, index) => `${index + 1}. ${row.expectedDate}: ${row.clientName} - ${row.invoiceNumber}; ${formatMoney(row.amount, row.currency)}; ${row.confidence.replace('_', ' ')}; ${row.reason}`)
      : ['No open cash forecast rows.']),
    '',
    'Compliance checkpoints',
    compliance.summary,
    `Final notices: ${compliance.finalNoticeReadyCount}`,
    `Dispute holds: ${compliance.disputeHoldCount}`,
    `Missed promises: ${compliance.missedPromiseCount}`,
    '',
    'Assistant handoff summary',
    assistant.summary,
    '',
    'Included companion exports',
    '- Owner weekly report',
    '- Weekly review packet',
    '- Compliance review',
    '- Daily mail-merge CSV',
    '- Collections call list',
    '- Cash forecast CSV',
    '- Client risk register',
    '',
    'Subscription value note',
    `CollectCue is currently organizing ${formatMoney(summary.openTotal, currency)} of open A/R. At ${formatMoney(monthlyPrice, currency)}/month, one prevented missed follow-up or one recovered small invoice can cover the tool.`
  ].join('\n');
}

export function buildOwnerDashboardHtml(invoices: PortfolioInvoice[], now = new Date()) {
  const openInvoices = invoices.filter((invoice) => invoice.status !== 'paid');
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const actions = buildDailyCollectionActions(invoices, now);
  const forecast = buildCashForecast(invoices, now);
  const riskRows = buildClientRiskRegister(invoices, now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const generatedDate = localDateKey(now);
  const forecastThisMonth = forecast
    .filter((row) => row.confidence !== 'blocked' && row.expectedDate.slice(0, 7) === generatedDate.slice(0, 7))
    .reduce((sum, row) => sum + row.amount, 0);
  const blockedCash = forecast
    .filter((row) => row.confidence === 'blocked')
    .reduce((sum, row) => sum + row.amount, 0);
  const metric = (label: string, value: string, hint = '') => `<article class="metric"><span>${htmlEscape(label)}</span><strong>${htmlEscape(value)}</strong>${hint ? `<small>${htmlEscape(hint)}</small>` : ''}</article>`;
  const actionRows = actions.slice(0, 8).map((action) => `<li><strong>${htmlEscape(action.invoice.clientName)} - ${htmlEscape(action.invoice.invoiceNumber)}</strong><span>${htmlEscape(action.stage)} / ${htmlEscape(action.nextBestAction)}</span></li>`).join('');
  const riskTable = riskRows.slice(0, 8).map((row) => `<tr><td>${htmlEscape(row.clientName)}</td><td>${htmlEscape(row.highestRisk)}</td><td>${htmlEscape(formatMoney(row.overdueTotal, currency))}</td><td>${htmlEscape(String(row.openDisputes))}</td><td>${htmlEscape(String(row.missedPromises))}</td><td>${htmlEscape(row.nextBestAction)}</td></tr>`).join('');
  const forecastTable = forecast.slice(0, 10).map((row) => `<tr><td>${htmlEscape(row.expectedDate)}</td><td>${htmlEscape(row.clientName)}</td><td>${htmlEscape(row.invoiceNumber)}</td><td>${htmlEscape(row.confidence.replace('_', ' '))}</td><td>${htmlEscape(formatMoney(row.amount, row.currency))}</td><td>${htmlEscape(row.reason)}</td></tr>`).join('');
  const recommendations = health.recommendations.map((recommendation) => `<li>${htmlEscape(recommendation)}</li>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CollectCue owner dashboard</title>
  <style>
    body{margin:0;background:#f6f7f4;color:#17211b;font-family:Inter,Arial,sans-serif;padding:28px}
    main{max-width:1120px;margin:0 auto;background:#fff;border:1px solid #dfe5dc;border-radius:8px;padding:28px}
    h1{font-size:32px;margin:0 0 6px}h2{font-size:20px;margin:28px 0 10px}p{color:#4d5b66;line-height:1.55}
    .hero{display:flex;justify-content:space-between;gap:18px;align-items:flex-start;border-bottom:1px solid #dfe5dc;padding-bottom:18px}
    .badge{display:inline-block;border-radius:999px;background:#e6f3df;color:#235241;font-weight:800;padding:8px 12px}
    .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:18px}
    .metric{border:1px solid #dfe5dc;background:#f6f7f4;border-radius:8px;padding:14px}.metric span{display:block;font-size:12px;text-transform:uppercase;font-weight:800;color:#4d5b66}.metric strong{display:block;margin-top:5px;font-size:21px}.metric small{display:block;margin-top:4px;color:#4d5b66}
    .grid{display:grid;grid-template-columns:0.8fr 1.2fr;gap:18px}.panel{border:1px solid #dfe5dc;border-radius:8px;padding:16px;background:#fff}
    ul{padding-left:18px}li{margin:8px 0}li span{display:block;color:#4d5b66;margin-top:2px}
    table{width:100%;border-collapse:collapse;margin-top:10px}th,td{text-align:left;border-bottom:1px solid #dfe5dc;padding:10px;font-size:14px;vertical-align:top}th{font-size:12px;text-transform:uppercase;color:#4d5b66}
    @media(max-width:820px){body{padding:14px}main{padding:18px}.hero{display:block}.metrics,.grid{grid-template-columns:1fr}table{display:block;overflow-x:auto}}
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <div>
        <h1>CollectCue owner dashboard</h1>
        <p>Generated ${htmlEscape(generatedDate)}. A focused A/R operating dashboard for owner review, assistant delegation, and weekly cash-flow decisions.</p>
      </div>
      <span class="badge">A/R health ${htmlEscape(String(health.score))}/100</span>
    </section>
    <section class="metrics">
      ${metric('Open invoices', String(openInvoices.length), `${summary.criticalCount} critical`)}
      ${metric('Open cash at risk', formatMoney(summary.openTotal, currency))}
      ${metric('Overdue cash', formatMoney(summary.overdueTotal, currency))}
      ${metric('Expected this month', formatMoney(forecastThisMonth, currency), `${formatMoney(blockedCash, currency)} blocked`)}
    </section>
    <section class="grid">
      <article class="panel">
        <h2>This week focus</h2>
        <ul>${recommendations || '<li>Keep invoices current with scheduled reminders.</li>'}</ul>
      </article>
      <article class="panel">
        <h2>Due collection actions</h2>
        <ul>${actionRows || '<li>No follow-ups are due today.</li>'}</ul>
      </article>
    </section>
    <section>
      <h2>Highest-risk clients</h2>
      <table><thead><tr><th>Client</th><th>Risk</th><th>Overdue</th><th>Disputes</th><th>Missed promises</th><th>Next action</th></tr></thead><tbody>${riskTable || '<tr><td colspan="6">No client risk rows are currently tracked.</td></tr>'}</tbody></table>
    </section>
    <section>
      <h2>Cash forecast</h2>
      <table><thead><tr><th>Date</th><th>Client</th><th>Invoice</th><th>Confidence</th><th>Amount</th><th>Reason</th></tr></thead><tbody>${forecastTable || '<tr><td colspan="6">No open cash forecast rows.</td></tr>'}</tbody></table>
    </section>
  </main>
</body>
</html>`;
}

export function buildFinalNoticeDemandLetter(invoices: PortfolioInvoice[], now = new Date()) {
  const generatedDate = localDateKey(now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const candidates = invoices
    .filter((invoice) => invoice.status !== 'paid')
    .map((invoice) => ({ invoice, overdueDays: daysOverdue(invoice.dueDate, now) }))
    .filter(({ invoice, overdueDays }) => overdueDays >= 28 || Boolean(invoice.promise?.promisedDate && invoice.promise.promisedDate < generatedDate))
    .filter(({ invoice }) => !(invoice.dispute?.reason || invoice.dispute?.nextStep))
    .sort((left, right) => right.overdueDays - left.overdueDays || right.invoice.amount - left.invoice.amount);
  const totalDue = candidates.reduce((sum, { invoice }) => sum + invoice.amount, 0);
  const responseDeadline = offsetDate(generatedDate, 5);
  const clientName = candidates[0]?.invoice.clientName || 'Client';
  const invoiceRows = candidates.map(({ invoice, overdueDays }, index) => `${index + 1}. ${invoice.invoiceNumber} - ${formatMoney(invoice.amount, invoice.currency)} - due ${invoice.dueDate} - ${overdueDays} days overdue`).join('\n');

  return [
    'CollectCue final notice demand letter',
    `Generated: ${generatedDate}`,
    '',
    'Use case',
    'Send this only after normal reminders have failed. Review for accuracy, contract language, and local legal requirements before sending.',
    '',
    'Recipient',
    clientName,
    '',
    'Subject',
    `Final notice: payment required by ${responseDeadline}`,
    '',
    'Letter',
    `Dear ${clientName},`,
    '',
    candidates.length
      ? `Our records show ${candidates.length} overdue invoice${candidates.length === 1 ? '' : 's'} totaling ${formatMoney(totalDue, currency)}. These invoices are past the normal reminder and follow-up window.`
      : 'Our records do not currently show an invoice that meets the final-notice threshold.',
    '',
    candidates.length ? 'Invoices included in this notice:' : 'No final-notice invoices were included.',
    candidates.length ? invoiceRows : '- No eligible invoice found. Use the escalation memo for earlier-stage follow-up.',
    '',
    `Please remit payment or reply with a written payment date by ${responseDeadline}. If payment has already been sent, please send confirmation and remittance details so we can update the account.`,
    '',
    'If we do not receive payment or a written resolution by the deadline, we may pause additional work, escalate the account for management review, and evaluate the next collection step available under our agreement.',
    '',
    'This notice is intended to resolve the account without further escalation. Thank you for giving it prompt attention.',
    '',
    'Sincerely,',
    'Accounts receivable',
    '',
    'Internal sender checklist',
    '- Confirm the invoice amounts, due dates, and payment instructions are correct.',
    '- Remove any invoice with an active dispute or unresolved service blocker.',
    '- Attach invoice PDFs or include the payment link before sending.',
    '- Keep a copy of the sent notice in the customer record.',
    '',
    'Disclaimer',
    'This is an operational collections template, not legal advice. Have counsel review before using it as a formal legal demand.'
  ].join('\n');
}

export function buildEscalationMemo(invoices: PortfolioInvoice[], now = new Date()): EscalationMemo {
  const open = invoices.filter((invoice) => invoice.status !== 'paid');
  const today = localDateKey(now);
  const items = open
    .map((invoice): EscalationMemoItem => {
      const overdue = daysOverdue(invoice.dueDate, now);
      const amount = formatMoney(invoice.amount, invoice.currency);

      if (invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep)) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          amount: invoice.amount,
          currency: invoice.currency,
          overdueDays: overdue,
          lane: 'pause_dispute',
          action: `Pause collection escalation and assign ${invoice.dispute.owner || 'an owner'} to unblock the dispute.`,
          rationale: invoice.dispute.nextStep || invoice.dispute.reason || 'Invoice has an unresolved blocker before payment can be forecasted.'
        };
      }

      if (invoice.promise?.promisedDate && invoice.promise.promisedDate < today) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          amount: invoice.amount,
          currency: invoice.currency,
          overdueDays: overdue,
          lane: 'broken_promise',
          action: 'Call today, reference the missed promise, and request a same-day payment confirmation.',
          rationale: `Payment was promised for ${invoice.promise.promisedDate} but is not marked paid.`
        };
      }

      if (overdue >= 28) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          amount: invoice.amount,
          currency: invoice.currency,
          overdueDays: overdue,
          lane: 'final_notice',
          action: 'Send final notice and decide whether to pause new work until payment is confirmed.',
          rationale: `${amount} is ${overdue} days overdue and past the final-notice threshold.`
        };
      }

      if (overdue >= 14) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          amount: invoice.amount,
          currency: invoice.currency,
          overdueDays: overdue,
          lane: 'phone_call',
          action: 'Call accounts payable and ask for an exact payment date or approval blocker.',
          rationale: `${amount} is ${overdue} days overdue and needs live confirmation.`
        };
      }

      if (overdue > 0) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          amount: invoice.amount,
          currency: invoice.currency,
          overdueDays: overdue,
          lane: 'payment_plan',
          action: 'Send the next follow-up and offer a short payment-plan option if cash timing is the blocker.',
          rationale: `${amount} is ${overdue} days overdue but still early enough for a constructive payment conversation.`
        };
      }

      return {
        clientName: invoice.clientName,
        invoiceNumber: invoice.invoiceNumber,
        amount: invoice.amount,
        currency: invoice.currency,
        overdueDays: overdue,
        lane: 'scheduled',
        action: 'Keep the reminder sequence scheduled and confirm the payer has the invoice and payment link.',
        rationale: `${amount} is not overdue yet.`
      };
    })
    .sort((left, right) => escalationRank(left.lane) - escalationRank(right.lane) || right.overdueDays - left.overdueDays || right.amount - left.amount);

  const finalNoticeCount = items.filter((item) => item.lane === 'final_notice').length;
  const brokenPromiseCount = items.filter((item) => item.lane === 'broken_promise').length;
  const blockedDisputeCount = items.filter((item) => item.lane === 'pause_dispute').length;
  const phoneCallCount = items.filter((item) => item.lane === 'phone_call').length;
  const paymentPlanCount = items.filter((item) => item.lane === 'payment_plan').length;
  const scheduledCount = items.filter((item) => item.lane === 'scheduled').length;
  const summary = open.length
    ? `${open.length} open invoice${open.length === 1 ? '' : 's'} sorted into escalation lanes: ${finalNoticeCount} final notice, ${brokenPromiseCount} broken promise, ${blockedDisputeCount} blocked, ${phoneCallCount} call, ${paymentPlanCount} payment-plan, ${scheduledCount} scheduled.`
    : 'No open invoices need escalation.';

  const message = [
    'CollectCue escalation memo',
    `Generated: ${today}`,
    '',
    'Summary',
    summary,
    '',
    'Escalation lanes',
    ...(items.length ? items.slice(0, 15).map((item, index) => `${index + 1}. ${item.clientName} - ${item.invoiceNumber}: ${item.lane.replace('_', ' ')}; ${formatMoney(item.amount, item.currency)}; ${item.overdueDays} days overdue; ${item.action} Rationale: ${item.rationale}`) : ['No open invoices are currently tracked.'])
  ].join('\n');

  return {
    generatedDate: today,
    openInvoiceCount: open.length,
    finalNoticeCount,
    brokenPromiseCount,
    blockedDisputeCount,
    phoneCallCount,
    paymentPlanCount,
    scheduledCount,
    items,
    summary,
    message
  };
}

export function buildCollectionsPolicy(invoices: PortfolioInvoice[], now = new Date()): CollectionsPolicy {
  const summary = summarizePortfolio(invoices, now);
  const health = scoreARHealth(invoices, now);
  const currency = invoices.find((invoice) => invoice.currency)?.currency || 'USD';
  const riskPosture: CollectionsPolicy['riskPosture'] = health.grade === 'urgent' || summary.criticalCount > 0
    ? 'strict'
    : health.grade === 'at_risk' || health.grade === 'watch'
      ? 'watch'
      : 'standard';
  const depositLine = riskPosture === 'strict'
    ? 'Require a deposit or written payment schedule before starting additional work for overdue accounts.'
    : riskPosture === 'watch'
      ? 'Request deposits for larger projects or clients with prior late-payment history.'
      : 'Use deposits for new clients, large projects, or custom work.';
  const holdLine = riskPosture === 'strict'
    ? 'Pause non-critical new work when an invoice is 28+ days overdue unless leadership approves an exception.'
    : 'Review work holds when an invoice reaches final-notice status or a payment promise is missed.';

  const policyText = [
    'CollectCue collections policy',
    `Generated: ${localDateKey(now)}`,
    '',
    'Portfolio context',
    `Open invoices: ${summary.invoiceCount}`,
    `Open cash at risk: ${formatMoney(summary.openTotal, currency)}`,
    `Overdue cash at risk: ${formatMoney(summary.overdueTotal, currency)}`,
    `A/R health: ${health.score}/100 (${health.grade.replace('_', ' ')})`,
    `Recommended posture: ${riskPosture}`,
    '',
    'Payment terms',
    '- Send every invoice with the due date, accepted payment methods, and payment link when available.',
    '- Confirm receipt within two business days for new clients and invoices over the normal project size.',
    `- ${depositLine}`,
    '',
    'Follow-up cadence',
    '- Send a before-due reminder two days before the due date.',
    '- Send a same-day reminder on the due date.',
    '- Send the first overdue follow-up at seven days overdue and ask for an exact payment date.',
    '- Send an action-needed notice at fourteen days overdue and call accounts payable.',
    '- Send final notice at twenty-eight days overdue and document the escalation decision.',
    '',
    'Escalation rules',
    `- ${holdLine}`,
    '- Log every payment promise with date, owner, and note. Missed promises become same-day call tasks.',
    '- Log every dispute with reason, owner, and next resolution step before forecasting cash.',
    '- Keep a weekly owner report with cash at risk, blocked cash, high-risk clients, and next actions.',
    '',
    'Disclaimer',
    'This policy is an operational template, not legal, accounting, or debt-collection advice. Confirm contract terms and local rules before use.'
  ].join('\n');

  return {
    generatedDate: localDateKey(now),
    invoiceCount: summary.invoiceCount,
    riskPosture,
    summary: `${summary.invoiceCount} open invoice${summary.invoiceCount === 1 ? '' : 's'} with ${formatMoney(summary.overdueTotal, currency)} overdue; recommended policy posture is ${riskPosture}.`,
    policyText
  };
}

export function buildComplianceReview(invoices: PortfolioInvoice[], now = new Date()): ComplianceReview {
  const today = localDateKey(now);
  const open = invoices.filter((invoice) => invoice.status !== 'paid');
  const health = scoreARHealth(invoices, now);
  const escalation = buildEscalationMemo(invoices, now);
  const finalNoticeReady = escalation.items.filter((item) => item.lane === 'final_notice');
  const disputeHolds = open.filter((invoice) => invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep));
  const missedPromises = open.filter((invoice) => invoice.promise?.promisedDate && invoice.promise.promisedDate < today);
  const missingEmail = open.filter((invoice) => !invoice.clientEmail.includes('@'));
  const missingPaymentLink = open.filter((invoice) => !invoice.paymentLink);
  const reviewLevel: ComplianceReview['reviewLevel'] = disputeHolds.length || finalNoticeReady.length > 1 || health.grade === 'urgent'
    ? 'caution'
    : finalNoticeReady.length || missedPromises.length || missingEmail.length
      ? 'review'
      : 'clear';

  const reviewText = [
    'CollectCue collections compliance review',
    `Generated: ${today}`,
    '',
    'Review level',
    reviewLevel,
    '',
    'Operational risk summary',
    `Open invoices reviewed: ${open.length}`,
    `Final-notice candidates: ${finalNoticeReady.length}`,
    `Dispute holds: ${disputeHolds.length}`,
    `Missed payment promises: ${missedPromises.length}`,
    `Missing client email: ${missingEmail.length}`,
    `Missing payment link: ${missingPaymentLink.length}`,
    '',
    'Send-before checklist',
    '- Confirm invoice number, balance, due date, client contact, and payment instructions before sending.',
    '- Remove or soften final-notice language for any invoice with an unresolved dispute or service blocker.',
    '- Avoid threats, legal claims, fee claims, or collection-agency references unless contract terms and counsel support them.',
    '- Include a clear way to pay or reply with a payment date or blocker.',
    '- Save the sent message, call notes, payment promises, and dispute updates in the customer record.',
    '',
    'Final-notice review',
    ...(finalNoticeReady.length
      ? finalNoticeReady.map((item, index) => `${index + 1}. ${item.clientName} - ${item.invoiceNumber}: ${formatMoney(item.amount, item.currency)}; ${item.overdueDays} days overdue; verify contract, attachments, and pause-work language before sending.`)
      : ['No invoice currently meets the final-notice review lane.']),
    '',
    'Dispute and blocker hold list',
    ...(disputeHolds.length
      ? disputeHolds.map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: owner ${invoice.dispute?.owner || 'unassigned'}; ${invoice.dispute?.nextStep || invoice.dispute?.reason || 'confirm blocker'}; do not escalate until resolved.`)
      : ['No dispute holds are currently tracked.']),
    '',
    'Promise follow-up review',
    ...(missedPromises.length
      ? missedPromises.map((invoice, index) => `${index + 1}. ${invoice.clientName} - ${invoice.invoiceNumber}: promised ${invoice.promise?.promisedDate}; call before escalating and ask for same-day confirmation.`)
      : ['No missed payment promises are currently tracked.']),
    '',
    'Suggested safe wording',
    'Subject: Action needed on open invoice',
    'Body: Our records show this invoice is still open. Please send payment confirmation, a payment date, or the blocker we should help resolve. If this has already been paid, send remittance details so we can update the account.',
    '',
    'Disclaimer',
    'This is an operational review checklist, not legal, accounting, or debt-collection advice. Confirm contract terms and local rules before using escalation language.'
  ].join('\n');

  return {
    generatedDate: today,
    reviewLevel,
    finalNoticeReadyCount: finalNoticeReady.length,
    disputeHoldCount: disputeHolds.length,
    missedPromiseCount: missedPromises.length,
    summary: `${reviewLevel} review: ${finalNoticeReady.length} final-notice candidate${finalNoticeReady.length === 1 ? '' : 's'}, ${disputeHolds.length} dispute hold${disputeHolds.length === 1 ? '' : 's'}, and ${missedPromises.length} missed promise${missedPromises.length === 1 ? '' : 's'} before sending escalation language.`,
    reviewText
  };
}

export function buildCashForecast(invoices: PortfolioInvoice[], now = new Date()): CashForecastRow[] {
  return invoices
    .filter((invoice) => invoice.status !== 'paid')
    .map((invoice) => {
      if (invoice.dispute && (invoice.dispute.reason || invoice.dispute.nextStep)) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          expectedDate: 'blocked',
          amount: invoice.amount,
          currency: invoice.currency,
          confidence: 'blocked' as const,
          reason: invoice.dispute.nextStep || invoice.dispute.reason || 'Resolve invoice dispute before forecasting payment.'
        };
      }

      if (invoice.promise?.promisedDate) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          expectedDate: invoice.promise.promisedDate,
          amount: invoice.amount,
          currency: invoice.currency,
          confidence: 'promised' as const,
          reason: invoice.promise.note || 'Client gave a payment promise.'
        };
      }

      const overdue = daysOverdue(invoice.dueDate, now);
      if (overdue <= 0) {
        return {
          clientName: invoice.clientName,
          invoiceNumber: invoice.invoiceNumber,
          expectedDate: invoice.dueDate,
          amount: invoice.amount,
          currency: invoice.currency,
          confidence: 'scheduled' as const,
          reason: 'Invoice is not overdue yet; forecast on due date.'
        };
      }

      return {
        clientName: invoice.clientName,
        invoiceNumber: invoice.invoiceNumber,
        expectedDate: nextReminderDate(invoice.dueDate, now),
        amount: invoice.amount,
        currency: invoice.currency,
        confidence: 'follow_up' as const,
        reason: `No payment promise yet; ${overdue} days overdue and needs follow-up.`
      };
    })
    .sort((left, right) => {
      if (left.confidence === 'blocked' && right.confidence !== 'blocked') return 1;
      if (left.confidence !== 'blocked' && right.confidence === 'blocked') return -1;
      const dateCompare = left.expectedDate.localeCompare(right.expectedDate);
      if (dateCompare !== 0) return dateCompare;
      return right.amount - left.amount;
    });
}

function escalationRank(lane: EscalationMemoItem['lane']) {
  return {
    pause_dispute: 0,
    broken_promise: 1,
    final_notice: 2,
    phone_call: 3,
    payment_plan: 4,
    scheduled: 5
  }[lane];
}

export function buildCashForecastCsv(rows: CashForecastRow[]) {
  return [
    'client_name,invoice_number,expected_date,amount,currency,confidence,reason',
    ...rows.map((row) => [
      row.clientName,
      row.invoiceNumber,
      row.expectedDate,
      String(row.amount),
      row.currency,
      row.confidence,
      row.reason
    ].map(csvEscape).join(','))
  ].join('\n');
}

export function buildClientPaymentStatusPage(input: InvoiceInput, plan = buildInvoicePlan(input)) {
  const amount = formatMoney(input.amount, input.currency);
  const paymentButton = input.paymentLink
    ? `<a class="button" href="${htmlEscape(input.paymentLink)}">Pay invoice ${htmlEscape(input.invoiceNumber)}</a>`
    : '<p class="muted">Payment link not provided. Reply to the sender to request payment instructions.</p>';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Payment status for invoice ${htmlEscape(input.invoiceNumber)}</title>
  <style>
    body{margin:0;background:#f6f7f4;color:#16191d;font-family:Arial,sans-serif;line-height:1.5}
    main{max-width:760px;margin:0 auto;padding:32px 18px}
    .panel{background:#fff;border:1px solid #d9ded7;border-radius:8px;padding:24px}
    .eyebrow{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4d5b66}
    h1{margin:8px 0 8px;font-size:32px;line-height:1.1}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:20px 0}
    .metric{border:1px solid #d9ded7;border-radius:8px;padding:12px;background:#f6f7f4}
    .metric small{display:block;color:#4d5b66;font-weight:700}
    .metric strong{display:block;margin-top:4px;font-size:18px}
    .button{display:inline-block;margin-top:10px;background:#235241;color:#fff;text-decoration:none;border-radius:6px;padding:12px 16px;font-weight:700}
    .muted{color:#4d5b66}
  </style>
</head>
<body>
  <main>
    <section class="panel">
      <p class="eyebrow">Payment status</p>
      <h1>Invoice ${htmlEscape(input.invoiceNumber)}</h1>
      <p class="muted">${htmlEscape(input.clientName)} · ${htmlEscape(input.workDescription)}</p>
      <div class="grid">
        <div class="metric"><small>Amount due</small><strong>${htmlEscape(amount)}</strong></div>
        <div class="metric"><small>Due date</small><strong>${htmlEscape(formatDate(input.dueDate))}</strong></div>
        <div class="metric"><small>Status</small><strong>${htmlEscape(plan.riskLabel)}</strong></div>
      </div>
      <p>${htmlEscape(plan.nextBestAction)}</p>
      ${paymentButton}
      <p class="muted">This page summarizes the current invoice status and is not legal, accounting, or debt-collection advice.</p>
    </section>
  </main>
</body>
</html>`;
}

export function buildBillingActivationChecklist(appUrl = 'https://collectcue.netlify.app') {
  return [
    'CollectCue billing activation checklist',
    '',
    'Fastest path: Stripe Payment Link',
    '1. In Stripe, create a recurring monthly product for CollectCue Pro at $15/month.',
    '2. Copy the live Stripe Payment Link URL.',
    `3. Set STRIPE_PAYMENT_LINK_URL to that live URL in the deployment environment.`,
    `4. Set NEXT_PUBLIC_APP_URL to ${appUrl}.`,
    '5. Redeploy the app.',
    '6. Run npm run check:env and confirm paymentMode is payment_link and canAcceptLivePayments is true.',
    '',
    'Full Stripe Checkout path',
    '1. Set STRIPE_SECRET_KEY to a live restricted/server key.',
    '2. Set STRIPE_PRICE_ID_MONTHLY to the live recurring $15/month price.',
    '3. Set STRIPE_WEBHOOK_SECRET after creating the webhook endpoint for /api/stripe/webhook.',
    `4. Set NEXT_PUBLIC_APP_URL to ${appUrl}.`,
    '5. Redeploy and run node scripts/check-env.mjs --require-live-payments.',
    '',
    'Current blocker if those values are missing:',
    'PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV'
  ].join('\n');
}

export function buildPaymentActivationPacket(appUrl = 'https://collectcue.netlify.app', monthlyPrice = defaultMonthlyPrice) {
  return [
    'CollectCue payment activation packet',
    '',
    'Goal',
    `Turn CollectCue Pro live at ${formatMoney(monthlyPrice, 'USD')}/month without changing product code.`,
    '',
    'Fastest live-payment path',
    '1. Create a live recurring Stripe Payment Link for CollectCue Pro.',
    `2. Price it at ${formatMoney(monthlyPrice, 'USD')}/month.`,
    '3. Copy the live Payment Link URL.',
    '4. Add the environment variables below to the deployment provider.',
    '5. Redeploy and run the verification commands.',
    '',
    'Payment Link env block',
    `NEXT_PUBLIC_APP_URL=${appUrl}`,
    'STRIPE_PAYMENT_LINK_URL=https://buy.stripe.com/replace-with-live-payment-link',
    '',
    'Full Stripe Checkout env block',
    `NEXT_PUBLIC_APP_URL=${appUrl}`,
    'STRIPE_SECRET_KEY=sk_live_replace_with_restricted_or_server_key',
    'STRIPE_PRICE_ID_MONTHLY=price_replace_with_live_monthly_price',
    'STRIPE_WEBHOOK_SECRET=whsec_replace_after_creating_webhook_endpoint',
    '',
    'Verification commands',
    'npm run check:env',
    'node scripts/check-env.mjs --require-live-payments',
    '',
    'Expected success signal',
    '- paymentMode is payment_link or stripe_checkout.',
    '- canAcceptLivePayments is true.',
    '- revenueStatus is ready_for_live_revenue.',
    '',
    'Netlify deployment notes',
    '- The current public deploy is static, so Stripe Payment Link is the fastest reliable public charging path.',
    '- Full Checkout and webhook routes exist in the Next.js app, but require a server-capable deployment path.',
    '- Keep the paid-beta lead form active until a real live checkout smoke passes.',
    '',
    'Buyer-facing fallback copy while billing is pending',
    'CollectCue Pro billing is being activated. Leave a work email and invoice volume, and we will follow up with the paid beta link.',
    '',
    'Go-live checklist',
    '- Confirm the Payment Link is in live mode, not test mode.',
    '- Confirm the price is monthly recurring and matches CollectCue Pro.',
    '- Confirm the Start Pro button redirects to live checkout after redeploy.',
    '- Submit a low-risk live payment or dashboard-verified test before claiming revenue is live.',
    '- Export purchase-intent leads and contact high-priority leads after activation.',
    '',
    'Current blocker if env vars are missing',
    'PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV'
  ].join('\n');
}

export function buildManualPaidPilotPacket(leads: PaidPilotLead[] = [], monthlyPrice = defaultMonthlyPrice, now = new Date()) {
  const qualified = leads.map((lead) => {
    const volumeScore = lead.invoiceVolume.includes('50+') ? 4 : lead.invoiceVolume.includes('16-50') ? 3 : lead.invoiceVolume.includes('6-15') ? 2 : 1;
    const painScore = /late|overdue|cash|paid|collection|reminder|follow-up|followup/i.test(lead.collectionPain || '') ? 2 : 1;
    const priority = volumeScore >= 3 || painScore >= 2 ? 'invoice-now' : volumeScore === 2 ? 'qualify-first' : 'nurture';
    return { ...lead, priority };
  });
  const first = qualified[0];
  const buyerEmail = first?.email || 'buyer@example.com';
  const buyerHandle = buyerEmail.split('@')[0] || 'there';
  const price = formatMoney(monthlyPrice, 'USD');
  const annual = formatMoney(monthlyPrice * 12, 'USD');
  const invoiceEmail = [
    `Hi ${buyerHandle},`,
    '',
    `CollectCue Pro is ${price}/month. While live checkout is being activated, I can start you on a one-month paid pilot by sending a standard invoice for ${price}.`,
    '',
    'The pilot includes saved invoice follow-up workflows, owner dashboard exports, payment request pages, CSV imports, CRM task exports, and weekly collections packets.',
    '',
    'If that works, reply with the billing name and any purchase order details. I will send the first-month invoice and activation instructions.'
  ].join('\n');

  return [
    'CollectCue manual paid-pilot invoice packet',
    '',
    `Generated: ${now.toISOString()}`,
    '',
    'Purpose',
    'Use this only while Stripe Payment Link or Checkout credentials are not configured. It creates a clear manual-invoice path for buyers who are ready to pay without claiming live checkout is active.',
    '',
    'Pilot offer',
    `Product: CollectCue Pro`,
    `Price: ${price}/month`,
    `Annual equivalent: ${annual}/year`,
    'Term: first-month paid pilot, cancellable before month two unless the buyer confirms renewal.',
    '',
    'Manual invoice line item',
    `CollectCue Pro - first-month paid pilot - ${price}`,
    'Description: Invoice follow-up workspace with collection queue, reminder drafts, owner dashboard, payment request pages, CSV imports, CRM task exports, and weekly collections packets.',
    '',
    'Buyer email copy',
    invoiceEmail,
    '',
    'Payment collection checklist',
    '1. Confirm the buyer email, billing name, and invoice tool preference.',
    `2. Issue a manual invoice for ${price} using the owner payment system.`,
    '3. Add the buyer to the purchase-intent lead list or Supabase leads table when database activation is available.',
    '4. Send the first 15-minute action plan and owner dashboard after payment or written approval.',
    '5. Replace this manual path with a live Stripe Payment Link as soon as STRIPE_PAYMENT_LINK_URL is configured.',
    '',
    'Qualified lead queue',
    ...(qualified.length ? qualified.map((lead, index) => `${index + 1}. ${lead.email} - ${lead.priority}; ${lead.businessType}; ${lead.invoiceVolume}; pain: ${lead.collectionPain || 'not provided'}`) : ['No saved leads found. Save a lead first, or use buyer@example.com as a placeholder before sending.']),
    '',
    'Do not claim',
    '- Do not say checkout is live until npm run check:env reports canAcceptLivePayments true.',
    '- Do not collect card details manually.',
    '- Do not promise recurring billing until Stripe Payment Link or Checkout is active.'
  ].join('\n');
}

export function buildBuyerTrustPilotTerms(appUrl = 'https://collectcue.netlify.app', monthlyPrice = defaultMonthlyPrice) {
  const price = formatMoney(monthlyPrice, 'USD');
  return [
    'CollectCue buyer trust and pilot terms packet',
    '',
    'Purpose',
    'Use this as the buyer-facing trust note before a paid pilot, manual invoice, Stripe Payment Link, or full Checkout activation. It reduces payment hesitation without claiming live checkout is active.',
    '',
    'Offer summary',
    `CollectCue Pro is ${price}/month for a focused invoice follow-up workspace: collection queue, reminder drafts, payment request pages, client status pages, owner dashboards, CSV import, CRM task export, and weekly collection packets.`,
    '',
    'First-month pilot terms',
    `- The first month is billed at ${price}.`,
    '- The buyer can cancel before month two and will not be billed for a renewal unless recurring Stripe billing is active or the buyer confirms a manual renewal.',
    '- The first 7 days focus on importing invoices, sending safe reminder drafts, and proving whether the workspace saves enough time or recovered cash to justify continuing.',
    '- The buyer keeps exported reminders, reports, CSVs, and HTML payment pages created during the pilot.',
    '',
    'Refund and cancellation policy',
    '- If the buyer pays for the first month and cannot reasonably use CollectCue because of a product-side issue that is reported within 7 days, offer a first-month refund or manual credit.',
    '- If the buyer cancels before the next billing date, stop renewal billing and keep access active through the paid period when technically available.',
    '- Do not promise recovery of any specific invoice balance; payment outcomes depend on the buyer, their customers, and their existing contracts.',
    '',
    'Payment safety',
    '- CollectCue does not ask buyers to send card numbers by email or chat.',
    '- Live card payments should run through Stripe Payment Link or Stripe Checkout after environment verification passes.',
    '- While checkout is not configured, use a normal invoice from the owner payment system instead of collecting card details manually.',
    '- Current public app URL: ' + appUrl,
    '',
    'Data handling',
    '- The current static public deploy stores trial invoice data in the browser unless Supabase production storage is configured.',
    '- Buyers should avoid importing sensitive personal data that is not needed for invoice follow-up.',
    '- Export and delete browser-local trial data before sharing a device or moving to production storage.',
    '',
    'Support expectations',
    '- Pilot support covers import help, workflow setup, reminder wording, export guidance, and activation steps.',
    '- Legal, tax, accounting, and collections-law decisions remain the buyer responsibility.',
    '- The buyer should review reminder language against their customer relationship and local rules before sending.',
    '',
    'Activation requirements before saying live checkout is ready',
    '- npm run check:env must report canAcceptLivePayments true.',
    '- paymentMode must be payment_link or stripe_checkout.',
    '- revenueStatus must be ready_for_live_revenue.',
    '- A real redirect or dashboard-confirmed live payment path must be smoke-tested.',
    '',
    'Buyer-facing short copy',
    `CollectCue Pro is ${price}/month. The first month is a cancellable pilot focused on turning your open invoices into a prioritized follow-up queue, ready-to-send reminders, owner reports, and payment request pages. Card payments run through Stripe once live billing is configured; until then, we can use a standard invoice and will not ask for card details manually.`
  ].join('\n');
}

export function buildDatabaseActivationPacket(appUrl = 'https://collectcue.netlify.app') {
  return [
    'CollectCue database activation packet',
    '',
    'Goal',
    'Turn CollectCue from browser/file-backed trial storage into persistent Supabase-backed production storage for invoices, purchase-intent leads, and subscription state.',
    '',
    'Production database env block',
    `NEXT_PUBLIC_APP_URL=${appUrl}`,
    'SUPABASE_URL=https://replace-with-project-ref.supabase.co',
    'SUPABASE_SERVICE_ROLE_KEY=replace-with-server-only-service-role-key',
    '',
    'Migration to run',
    'supabase/migrations/001_init.sql',
    '',
    'Tables created',
    '- invoices: invoice queue, status, due dates, tone, payment links, and created_at.',
    '- purchase_intent_leads: paid-beta and checkout-fallback lead capture.',
    '- subscriptions: Stripe customer, subscription id, status, and current period end.',
    '',
    'Activation steps',
    '1. Create or open a Supabase project.',
    '2. Run supabase/migrations/001_init.sql in the SQL editor or migration pipeline.',
    '3. Copy the project URL into SUPABASE_URL.',
    '4. Copy the service role key into SUPABASE_SERVICE_ROLE_KEY as a server-only environment variable.',
    '5. Redeploy the full Next.js app with API routes enabled.',
    '6. Run npm run check:env and confirm databaseMode is supabase.',
    '7. Create a test invoice or paid-beta lead and confirm it appears in the Supabase table.',
    '',
    'Static deploy caveat',
    'The current Netlify connector upload serves static-deploy/index.html, so browser-local queue storage remains the public fallback until the full Next.js app is deployed through a build path with API routes/server functions.',
    '',
    'Safety notes',
    '- Never expose SUPABASE_SERVICE_ROLE_KEY in client-side JavaScript.',
    '- Use row-level security policies before adding multi-user accounts.',
    '- Keep workspace backup export available as a recovery path before migration.',
    '',
    'Expected ready signal',
    'databaseMode is supabase and supabaseConfigured is true in /api/status or npm run check:env.'
  ].join('\n');
}

export function buildAccountingImportGuide() {
  return [
    'CollectCue accounting import guide',
    '',
    'Goal',
    'Export open or overdue invoices from QuickBooks, Stripe, FreshBooks, Xero, Wave, or a spreadsheet, then paste the CSV into CollectCue to create a prioritized collection queue.',
    '',
    'Required fields',
    '- Client/customer name',
    '- Invoice number or invoice id',
    '- Amount, balance, total, or amount due',
    '- Due date',
    '',
    'Recommended fields',
    '- Client/customer email',
    '- Currency',
    '- Description or memo',
    '- Tone',
    '',
    'Accepted header names',
    '- Client name: client_name, clientname, customer, customername, client',
    '- Client email: client_email, clientemail, email, customeremail',
    '- Invoice number: invoice_number, invoicenumber, invoice, number, invoiceid',
    '- Amount: amount, balance, total, amountdue',
    '- Currency: currency',
    '- Due date: due_date, duedate, due, date',
    '- Description: description, memo, work, item',
    '- Tone: tone',
    '',
    'Source notes',
    '- QuickBooks: export invoice list or open invoices, keep Customer, No., Balance, Due date, and Email when available.',
    '- Stripe: export invoices, keep Customer Email, Number, Amount Due, Currency, and Due Date.',
    '- FreshBooks/Xero/Wave: export unpaid invoices, keep Client/Customer, Invoice Number, Balance/Total, Due Date, and Email.',
    '- Spreadsheet: use the CollectCue sample CSV headers when possible.',
    '',
    'Example CSV',
    'client_name,client_email,invoice_number,amount,currency,due_date,description,tone',
    'Northstar Dental,ap@northstar.example,INV-2026-41,2400,USD,2026-06-10,Monthly support,firm',
    'Riverfront Studio,owner@riverfront.example,INV-2026-42,875,USD,2026-06-20,Design sprint,executive',
    '',
    'Import checks',
    '- Remove fully paid invoices before import.',
    '- Make sure due dates use YYYY-MM-DD or another browser-readable date format.',
    '- Confirm amounts are positive numbers. Dollar signs and commas are okay.',
    '- Import a small sample first, then use queue export or workspace backup before adding a large list.'
  ].join('\n');
}

export function buildSettlementOffer(input: InvoiceInput, now = new Date(), depositRatio = 0.4, installmentCount = 3): SettlementOffer {
  const safeDepositRatio = Math.min(0.9, Math.max(0.1, depositRatio));
  const safeInstallments = Math.max(1, Math.round(installmentCount));
  const depositAmount = roundMoney(input.amount * safeDepositRatio);
  const remainingBalance = roundMoney(Math.max(0, input.amount - depositAmount));
  const installmentAmount = roundMoney(remainingBalance / safeInstallments);
  const firstInstallmentDate = offsetDate(localDateKey(now), 7);
  const finalInstallmentDate = offsetDate(firstInstallmentDate, (safeInstallments - 1) * 14);
  const amount = formatMoney(input.amount, input.currency);
  const deposit = formatMoney(depositAmount, input.currency);
  const balance = formatMoney(remainingBalance, input.currency);
  const installment = formatMoney(installmentAmount, input.currency);

  return {
    invoiceNumber: input.invoiceNumber,
    clientName: input.clientName,
    amountDue: input.amount,
    currency: input.currency,
    depositAmount,
    remainingBalance,
    installmentCount: safeInstallments,
    installmentAmount,
    firstInstallmentDate,
    finalInstallmentDate,
    summary: `${deposit} upfront and ${safeInstallments} installments of ${installment} through ${finalInstallmentDate}.`,
    message: [
      `Settlement option for invoice ${input.invoiceNumber}`,
      '',
      `Client: ${input.clientName}`,
      `Amount due: ${amount}`,
      `Deposit to start: ${deposit}`,
      `Remaining balance: ${balance}`,
      `Installments: ${safeInstallments} payments of ${installment}`,
      `First installment due: ${firstInstallmentDate}`,
      `Final installment due: ${finalInstallmentDate}`,
      '',
      `If paying the full balance immediately is difficult, we can accept ${deposit} now and schedule the remaining ${balance} across ${safeInstallments} installments. This offer keeps the account active while creating a written payment commitment. Please reply to confirm acceptance or propose a specific payment date.`
    ].join('\n')
  };
}

function reminderEvents(input: InvoiceInput, plan: InvoicePlan) {
  return plan.reminders.map((reminder) => {
    const date = reminder.recommendedSendDate.replaceAll('-', '');
    const uid = `${input.invoiceNumber}-${reminder.stage}`.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
    return [
      'BEGIN:VEVENT',
      `UID:${uid}@collectcue`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')}`,
      `DTSTART;VALUE=DATE:${date}`,
      `SUMMARY:${escapeCalendarText(reminder.subject)}`,
      `DESCRIPTION:${escapeCalendarText(reminder.body)}`,
      'END:VEVENT'
    ].join('\r\n');
  });
}

export function estimateRecoveryImpact(summary: PortfolioSummary, monthlyPrice = defaultMonthlyPrice): RecoveryImpact {
  const activeInvoices = summary.agingBuckets.watch + summary.agingBuckets.late + summary.agingBuckets.critical;
  const estimatedAdminMinutesSaved = Math.max(activeInvoices, summary.invoiceCount) * 18;
  const priority = summary.criticalCount > 0 || summary.overdueTotal >= 2000
    ? 'high'
    : summary.overdueTotal > 0 || activeInvoices >= 2
      ? 'medium'
      : 'low';
  const breakEvenInvoiceAmount = monthlyPrice;
  const summaryText = summary.overdueTotal > 0
    ? `Recovering one overdue invoice or avoiding one missed follow-up can cover the ${formatMoney(monthlyPrice, 'USD')}/month plan.`
    : `Keeping follow-ups on schedule can cover the ${formatMoney(monthlyPrice, 'USD')}/month plan before invoices become late.`;

  return {
    monthlyPrice,
    openCashAtRisk: summary.openTotal,
    overdueCashAtRisk: summary.overdueTotal,
    estimatedAdminMinutesSaved,
    breakEvenInvoiceAmount,
    priority,
    summary: summaryText
  };
}

export function parseInvoiceCsvRows(csvText: string, now = new Date()): InvoiceCsvImportResult {
  const rows = parseCsv(csvText).filter((row) => row.some((cell) => cell.trim()));
  if (rows.length < 2) return { invoices: [], skippedRows: 0 };

  const headers = rows[0].map((header) => normalizeHeader(header));
  let skippedRows = 0;
  const invoices: PortfolioInvoice[] = [];

  for (const row of rows.slice(1)) {
    const record = Object.fromEntries(headers.map((header, index) => [header, row[index]?.trim() ?? '']));
    const clientName = pick(record, ['clientname', 'customer', 'customername', 'client']);
    const invoiceNumber = pick(record, ['invoicenumber', 'invoice', 'number', 'invoiceid']);
    const amount = Number(pick(record, ['amount', 'balance', 'total', 'amountdue']).replace(/[$,\s]/g, ''));
    const dueDate = pick(record, ['duedate', 'due', 'date']);

    if (!clientName || !invoiceNumber || !Number.isFinite(amount) || amount <= 0 || !validDate(dueDate)) {
      skippedRows += 1;
      continue;
    }

    const invoice: InvoiceInput = {
      clientName,
      clientEmail: pick(record, ['clientemail', 'customeremail', 'email']) || 'unknown@example.com',
      invoiceNumber,
      amount,
      currency: (pick(record, ['currency', 'curr']) || 'USD').toUpperCase().slice(0, 3),
      dueDate,
      workDescription: pick(record, ['workdescription', 'description', 'memo', 'service']) || 'Invoice services',
      paymentLink: pick(record, ['paymentlink', 'paylink', 'url']),
      tone: normalizeTone(pick(record, ['tone'])) ?? 'firm'
    };
    invoices.push({
      ...invoice,
      id: `${invoice.invoiceNumber}-${invoices.length}-${Date.now()}`,
      status: daysOverdue(invoice.dueDate, now) > 0 ? 'overdue' : 'sent'
    });
  }

  return { invoices, skippedRows };
}

export function buildImportReadinessReport(csvText: string, now = new Date()): InvoiceCsvReadinessReport {
  const rows = parseCsv(csvText).filter((row) => row.some((cell) => cell.trim()));
  if (rows.length < 2) {
    const reportText = [
      'CollectCue import readiness report',
      '',
      'Status',
      'No invoice rows found. Paste a CSV with a header row and at least one invoice row.',
      '',
      'Required headers',
      '- Client/customer name',
      '- Invoice number or invoice id',
      '- Amount, balance, total, or amount due',
      '- Due date in YYYY-MM-DD format'
    ].join('\n');
    return { readyRows: 0, skippedRows: 0, rows: [], reportText };
  }

  const headers = rows[0].map((header) => normalizeHeader(header));
  const checks = rows.slice(1).map((row, index): InvoiceCsvReadinessRow => {
    const record = Object.fromEntries(headers.map((header, columnIndex) => [header, row[columnIndex]?.trim() ?? '']));
    const clientName = pick(record, ['clientname', 'customer', 'customername', 'client']);
    const invoiceNumber = pick(record, ['invoicenumber', 'invoice', 'number', 'invoiceid']);
    const amountText = pick(record, ['amount', 'balance', 'total', 'amountdue']);
    const amount = Number(amountText.replace(/[$,\s]/g, ''));
    const dueDate = pick(record, ['duedate', 'due', 'date']);
    const issues = [
      clientName ? '' : 'missing client/customer name',
      invoiceNumber ? '' : 'missing invoice number',
      Number.isFinite(amount) && amount > 0 ? '' : 'missing positive amount',
      validDate(dueDate) ? '' : 'missing due date in YYYY-MM-DD format'
    ].filter(Boolean);

    return {
      rowNumber: index + 2,
      status: issues.length ? 'skipped' : 'ready',
      invoiceNumber: invoiceNumber || '(missing invoice number)',
      clientName: clientName || '(missing client)',
      issues
    };
  });
  const readyRows = checks.filter((row) => row.status === 'ready').length;
  const skippedRows = checks.length - readyRows;
  const importedPreview = parseInvoiceCsvRows(csvText, now);
  const reportText = [
    'CollectCue import readiness report',
    '',
    'Summary',
    `Ready rows: ${readyRows}`,
    `Skipped rows: ${skippedRows}`,
    `Importer would create: ${importedPreview.invoices.length} invoice records`,
    '',
    'Accepted header names',
    '- Client name: client_name, clientname, customer, customername, client',
    '- Client email: client_email, clientemail, email, customeremail',
    '- Invoice number: invoice_number, invoicenumber, invoice, number, invoiceid',
    '- Amount: amount, balance, total, amountdue',
    '- Due date: due_date, duedate, due, date',
    '',
    'Row review',
    ...checks.map((row) => `${row.rowNumber}. ${row.status.toUpperCase()} - ${row.clientName} / ${row.invoiceNumber}${row.issues.length ? ` - Fix: ${row.issues.join('; ')}` : ''}`),
    '',
    skippedRows
      ? 'Fix skipped rows, then import again so CollectCue can build a complete collection queue.'
      : 'All rows are ready to import. Import the queue, then export the first 15-minute action plan.'
  ].join('\n');

  return { readyRows, skippedRows, rows: checks, reportText };
}

export function buildWorkspaceSnapshot(invoices: PortfolioInvoice[], now = new Date()): WorkspaceSnapshot {
  return {
    app: 'CollectCue',
    version: 1,
    exportedAt: now.toISOString(),
    invoices: invoices.filter((invoice) => invoice.status !== 'paid').slice(0, 100)
  };
}

export function buildWorkspaceSnapshotJson(invoices: PortfolioInvoice[], now = new Date()) {
  return JSON.stringify(buildWorkspaceSnapshot(invoices, now), null, 2);
}

export function buildSamplePortfolio(now = new Date()): PortfolioInvoice[] {
  const today = startOfDay(now);
  const isoDate = (offsetDays: number) => {
    const date = new Date(today);
    date.setDate(date.getDate() + offsetDays);
    return localDateKey(date);
  };
  const createdAt = now.toISOString();

  return [
    {
      id: `sample-critical-${today.getTime()}`,
      status: 'overdue',
      clientName: 'Northstar Dental',
      clientEmail: 'ap@northstar.example',
      invoiceNumber: 'INV-DEMO-401',
      amount: 4200,
      currency: 'USD',
      dueDate: isoDate(-38),
      workDescription: 'Monthly care plan and support',
      paymentLink: '',
      tone: 'firm'
    },
    {
      id: `sample-promise-${today.getTime()}`,
      status: 'overdue',
      clientName: 'Harbor Studio',
      clientEmail: 'finance@harbor.example',
      invoiceNumber: 'INV-DEMO-402',
      amount: 1850,
      currency: 'USD',
      dueDate: isoDate(-16),
      workDescription: 'Campaign production retainer',
      paymentLink: '',
      tone: 'executive',
      promise: {
        promisedDate: isoDate(-2),
        note: 'Controller promised ACH after approval.',
        createdAt
      }
    },
    {
      id: `sample-dispute-${today.getTime()}`,
      status: 'overdue',
      clientName: 'Cedar Contracting',
      clientEmail: 'billing@cedar.example',
      invoiceNumber: 'INV-DEMO-403',
      amount: 3100,
      currency: 'USD',
      dueDate: isoDate(-23),
      workDescription: 'Project closeout package',
      paymentLink: '',
      tone: 'firm',
      dispute: {
        reason: 'Purchase order mismatch',
        owner: 'Operations',
        nextStep: 'Send corrected PO and revised invoice today.',
        createdAt
      }
    },
    {
      id: `sample-current-${today.getTime()}`,
      status: 'sent',
      clientName: 'Brightline Consulting',
      clientEmail: 'ops@brightline.example',
      invoiceNumber: 'INV-DEMO-404',
      amount: 950,
      currency: 'USD',
      dueDate: isoDate(5),
      workDescription: 'Advisory support block',
      paymentLink: '',
      tone: 'friendly'
    }
  ];
}

export function parseWorkspaceSnapshotJson(snapshotText: string, now = new Date()): WorkspaceSnapshotImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(snapshotText);
  } catch {
    return { invoices: [], skippedRows: 0, error: 'Snapshot JSON could not be parsed.' };
  }

  if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as WorkspaceSnapshot).invoices)) {
    return { invoices: [], skippedRows: 0, error: 'Snapshot must include an invoices array.' };
  }

  let skippedRows = 0;
  const invoices: PortfolioInvoice[] = [];

  for (const rawInvoice of (parsed as WorkspaceSnapshot).invoices.slice(0, 100)) {
    const invoice = normalizeSnapshotInvoice(rawInvoice, now);
    if (!invoice) {
      skippedRows += 1;
      continue;
    }
    invoices.push(invoice);
  }

  return { invoices, skippedRows };
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addCalendarDays(date: Date, days: number) {
  const copy = startOfDay(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function normalizeSnapshotInvoice(rawInvoice: unknown, now: Date): PortfolioInvoice | null {
  if (!rawInvoice || typeof rawInvoice !== 'object') return null;
  const record = rawInvoice as Partial<PortfolioInvoice>;
  const amount = Number(record.amount);
  if (!record.clientName || !record.invoiceNumber || !Number.isFinite(amount) || amount <= 0 || !record.dueDate || !validDate(record.dueDate)) {
    return null;
  }

  const invoice: PortfolioInvoice = {
    id: String(record.id || `${record.invoiceNumber}-${Date.now()}`),
    clientName: String(record.clientName),
    clientEmail: String(record.clientEmail || 'unknown@example.com'),
    invoiceNumber: String(record.invoiceNumber),
    amount,
    currency: String(record.currency || 'USD').toUpperCase().slice(0, 3),
    dueDate: record.dueDate,
    workDescription: String(record.workDescription || 'Invoice services'),
    paymentLink: String(record.paymentLink || ''),
    tone: normalizeTone(String(record.tone || 'firm')) ?? 'firm',
    status: normalizeStatus(record.status) ?? (daysOverdue(record.dueDate, now) > 0 ? 'overdue' : 'sent')
  };

  if (record.promise?.promisedDate || record.promise?.note) {
    invoice.promise = {
      promisedDate: String(record.promise.promisedDate || ''),
      note: String(record.promise.note || ''),
      createdAt: String(record.promise.createdAt || now.toISOString())
    };
  }

  if (record.dispute?.reason || record.dispute?.nextStep) {
    invoice.dispute = {
      reason: String(record.dispute.reason || ''),
      owner: String(record.dispute.owner || 'Unassigned'),
      nextStep: String(record.dispute.nextStep || ''),
      createdAt: String(record.dispute.createdAt || now.toISOString())
    };
  }

  return invoice;
}

function normalizeStatus(value: unknown): PortfolioInvoice['status'] | null {
  if (value === 'draft' || value === 'sent' || value === 'paid' || value === 'overdue') return value;
  return null;
}

function localDateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function offsetDate(date: string, days: number) {
  const value = new Date(`${date}T00:00:00`);
  value.setDate(value.getDate() + days);
  return localDateKey(value);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T00:00:00`));
}

function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD' }).format(amount || 0);
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function toneIntro(tone: InvoiceInput['tone']) {
  if (tone === 'friendly') return 'Hope you are doing well.';
  if (tone === 'executive') return 'I am checking in on the payment status.';
  if (tone === 'final') return 'We need to resolve this outstanding balance.';
  return 'I am following up on this invoice.';
}

function riskLabel(risk: InvoicePlan['risk'], overdue: number) {
  if (risk === 'current') return 'Current';
  if (risk === 'watch') return `${overdue} days overdue - watch`;
  if (risk === 'late') return `${overdue} days overdue - late`;
  return `${overdue} days overdue - critical`;
}

function agingBucket(overdue: number): AgingReportRow['bucket'] {
  if (overdue <= 0) return 'current';
  if (overdue <= 30) return '1_30';
  if (overdue <= 60) return '31_60';
  if (overdue <= 90) return '61_90';
  return '90_plus';
}

function nextBestAction(risk: InvoicePlan['risk']) {
  if (risk === 'current') return 'Send the before-due reminder and confirm the payment link is correct.';
  if (risk === 'watch') return 'Send the 7-day follow-up and ask for a payment date.';
  if (risk === 'late') return 'Send the 14-day action-needed note and call the client.';
  return 'Send the final notice, pause new work, and prepare escalation according to your terms.';
}

function nextReminderDate(dueDate: string, now: Date) {
  const offsets = [-2, 0, 7, 14, 28];
  const today = startOfDay(now).toISOString().slice(0, 10);
  return offsets.map((offset) => offsetDate(dueDate, offset)).find((date) => date >= today) ?? offsetDate(dueDate, 28);
}

function csvEscape(value: string) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function htmlEscape(value: string) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char] || char));
}

function arHealthSummary(grade: ARHealthScore['grade']) {
  switch (grade) {
    case 'strong':
      return 'Receivables are under control. Keep the cadence consistent.';
    case 'watch':
      return 'Receivables need attention before risk compounds.';
    case 'at_risk':
      return 'Cash collection is at risk. Work the priority queue today.';
    case 'urgent':
      return 'Collection risk is urgent. Escalate missed promises and critical invoices.';
  }
}

function escapeCalendarText(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function parseCsv(csvText: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const next = csvText[index + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      row.push(cell);
      cell = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  row.push(cell);
  rows.push(row);
  return rows;
}

function normalizeHeader(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function pick(record: Record<string, string>, keys: string[]) {
  return keys.map((key) => record[key]).find(Boolean) ?? '';
}

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime());
}

function normalizeTone(value: string): InvoiceInput['tone'] | null {
  if (value === 'friendly' || value === 'firm' || value === 'executive' || value === 'final') return value;
  return null;
}
