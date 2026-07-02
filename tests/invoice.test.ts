import { describe, expect, it } from 'vitest';
import { buildAccountingImportGuide, buildARHealthBrief, buildARKpiScorecard, buildAgingReport, buildAgingReportCsv, buildAssistantHandoffSop, buildBillingActivationChecklist, buildBuyerEvaluationBrief, buildBuyerTrustPilotTerms, buildCashForecast, buildCashForecastCsv, buildClientPaymentRequestHtml, buildClientPaymentStatusPage, buildClientRiskRegister, buildClientRiskRegisterCsv, buildClientStatementsHtml, buildCollectionPacket, buildCollectionsCallListCsv, buildCollectionsPlaybook, buildCollectionsPolicy, buildCollectionsRoadmapCsv, buildComplianceReview, buildCrmTaskCsv, buildDailyActionsPacket, buildDailyCollectionActions, buildDailyMailMergeCsv, buildDatabaseActivationPacket, buildDisputeLedger, buildEscalationMemo, buildFinalNoticeDemandLetter, buildFirstRunActionPlan, buildHandoffBundle, buildImportReadinessReport, buildInvoicePlan, buildLateFeeEstimate, buildManualPaidPilotPacket, buildOwnerDashboardHtml, buildOwnerWeeklyReport, buildPaymentActivationPacket, buildPaymentPlanSchedule, buildPaymentPlanScheduleCsv, buildPortfolioReminderCalendar, buildPromiseLedger, buildRecoveryValueReport, buildReminderCalendar, buildRoiProposal, buildSamplePortfolio, buildSettlementOffer, buildWeeklyReviewPacket, buildWorkspaceSnapshotJson, classifyRisk, daysOverdue, estimateRecoveryImpact, invoiceToCsvRow, parseInvoiceCsvRows, parseWorkspaceSnapshotJson, scoreARHealth, summarizeClientAccounts, summarizePortfolio } from '../src/lib/invoice';

describe('invoice planning', () => {
  it('classifies overdue risk', () => {
    expect(classifyRisk(0)).toBe('current');
    expect(classifyRisk(4)).toBe('watch');
    expect(classifyRisk(12)).toBe('late');
    expect(classifyRisk(30)).toBe('critical');
  });

  it('calculates overdue days from due date', () => {
    expect(daysOverdue('2026-06-20', new Date('2026-07-01T12:00:00'))).toBe(11);
  });

  it('builds a reminder sequence and payment plan', () => {
    const plan = buildInvoicePlan({
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-1',
      amount: 1000,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: 'https://pay.example/inv-1',
      tone: 'firm'
    }, new Date('2026-07-01T12:00:00'));

    expect(plan.risk).toBe('critical');
    expect(plan.reminders).toHaveLength(5);
    expect(plan.reminders[2].body).toContain('Payment link');
    expect(plan.paymentPlan).toContain('$500.00');
  });

  it('exports a csv row', () => {
    const input = {
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-1',
      amount: 1000,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: '',
      tone: 'firm' as const
    };
    const plan = buildInvoicePlan(input, new Date('2026-07-01T12:00:00'));
    expect(invoiceToCsvRow(input, plan)).toContain('"Acme"');
    expect(invoiceToCsvRow(input, plan)).toContain('"critical"');
  });

  it('builds a handoff-ready collection packet', () => {
    const input = {
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-1',
      amount: 1000,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: 'https://pay.example/inv-1',
      tone: 'firm' as const
    };
    const packet = buildCollectionPacket(input, buildInvoicePlan(input, new Date('2026-07-01T12:00:00')));
    expect(packet).toContain('CollectCue collection packet');
    expect(packet).toContain('Reminder sequence');
    expect(packet).toContain('Call script');
    expect(packet).toContain('Payment plan offer');
    expect(packet).toContain('https://pay.example/inv-1');
  });

  it('summarizes an invoice portfolio', () => {
    const summary = summarizePortfolio([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: '2',
        status: 'paid',
        clientName: 'Beta',
        clientEmail: 'ap@beta.example',
        invoiceNumber: 'INV-2',
        amount: 500,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(summary.invoiceCount).toBe(2);
    expect(summary.openTotal).toBe(1000);
    expect(summary.overdueTotal).toBe(1000);
    expect(summary.criticalCount).toBe(1);
    expect(summary.agingBuckets).toEqual({ current: 0, watch: 0, late: 0, critical: 1 });
  });

  it('builds an ics calendar file', () => {
    const input = {
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-1',
      amount: 1000,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: '',
      tone: 'firm' as const
    };
    const plan = buildInvoicePlan(input, new Date('2026-07-01T12:00:00'));
    const calendar = buildReminderCalendar(input, plan);
    expect(calendar).toContain('BEGIN:VCALENDAR');
    expect(calendar).toContain('Invoice INV-1 is due today');
  });

  it('builds a portfolio calendar file for all queued invoices', () => {
    const calendar = buildPortfolioReminderCalendar([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: '2',
        status: 'sent',
        clientName: 'Beta',
        clientEmail: 'ap@beta.example',
        invoiceNumber: 'INV-2',
        amount: 500,
        currency: 'USD',
        dueDate: '2026-06-15',
        workDescription: 'support',
        paymentLink: '',
        tone: 'friendly'
      }
    ]);

    expect(calendar).toContain('PRODID:-//CollectCue//Collection Queue//EN');
    expect(calendar).toContain('INV-1');
    expect(calendar).toContain('INV-2');
  });

  it('builds daily collection actions for due follow-ups', () => {
    const actions = buildDailyCollectionActions([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: '2',
        status: 'paid',
        clientName: 'Paid Co',
        clientEmail: 'ap@paid.example',
        invoiceNumber: 'INV-2',
        amount: 100,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'support',
        paymentLink: '',
        tone: 'friendly'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(actions).toHaveLength(1);
    expect(actions[0].invoice.invoiceNumber).toBe('INV-1');
    expect(actions[0].stage).toBe('7 days overdue');
    expect(buildDailyActionsPacket(actions)).toContain('CollectCue daily actions');
    expect(buildDailyActionsPacket(actions)).toContain('INV-1');
    expect(buildDailyMailMergeCsv(actions)).toContain('client_name,client_email,invoice_number');
    expect(buildDailyMailMergeCsv(actions)).toContain('"ap@acme.example"');
    expect(buildDailyMailMergeCsv(actions)).toContain('"Follow-up: invoice INV-1 is now overdue"');
  });

  it('builds an empty daily actions packet when nothing is due', () => {
    expect(buildDailyActionsPacket([])).toContain('No invoice follow-ups are due today');
  });

  it('builds a payment promise ledger for open promised invoices', () => {
    const ledger = buildPromiseLedger([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        promise: {
          promisedDate: '2026-07-03',
          note: 'Client promised ACH after CFO approval',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      },
      {
        id: '2',
        status: 'paid',
        clientName: 'Paid Co',
        clientEmail: 'ap@paid.example',
        invoiceNumber: 'INV-2',
        amount: 100,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'support',
        paymentLink: '',
        tone: 'friendly',
        promise: {
          promisedDate: '2026-07-02',
          note: 'Already paid',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ]);

    expect(ledger).toContain('CollectCue payment promise ledger');
    expect(ledger).toContain('INV-1');
    expect(ledger).toContain('Client promised ACH');
    expect(ledger).not.toContain('INV-2');
  });

  it('builds a dispute ledger for open disputed invoices', () => {
    const ledger = buildDisputeLedger([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        dispute: {
          reason: 'PO missing',
          owner: 'Operations',
          nextStep: 'Send corrected PO package',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ]);

    expect(ledger).toContain('CollectCue dispute ledger');
    expect(ledger).toContain('PO missing');
    expect(ledger).toContain('Send corrected PO package');
  });

  it('summarizes open invoices by client account', () => {
    const summaries = summarizeClientAccounts([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: '2',
        status: 'sent',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-2',
        amount: 500,
        currency: 'USD',
        dueDate: '2026-07-10',
        workDescription: 'support',
        paymentLink: '',
        tone: 'friendly'
      },
      {
        id: '3',
        status: 'paid',
        clientName: 'Paid Co',
        clientEmail: 'ap@paid.example',
        invoiceNumber: 'INV-3',
        amount: 5000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'support',
        paymentLink: '',
        tone: 'firm'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(summaries).toHaveLength(1);
    expect(summaries[0]).toMatchObject({
      clientName: 'Acme',
      invoiceCount: 2,
      openTotal: 1500,
      overdueTotal: 1000,
      highestRisk: 'critical'
    });
  });

  it('scores ar health from due follow-ups, critical invoices, and missed promises', () => {
    const health = scoreARHealth([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 3000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        promise: {
          promisedDate: '2026-06-29',
          note: 'Promised wire',
          createdAt: '2026-06-25T12:00:00.000Z'
        }
      },
      {
        id: '2',
        status: 'sent',
        clientName: 'Beta',
        clientEmail: 'ap@beta.example',
        invoiceNumber: 'INV-2',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-07-10',
        workDescription: 'support',
        paymentLink: '',
        tone: 'friendly'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(health.score).toBeLessThan(70);
    expect(health.grade).toBe('at_risk');
    expect(health.dueFollowUps).toBe(1);
    expect(health.brokenPromises).toBe(1);
    expect(health.criticalInvoices).toBe(1);
    expect(health.recommendations.join(' ')).toContain('Escalate 1 missed payment promise');
  });

  it('scores open disputes as ar health risk', () => {
    const health = scoreARHealth([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 2000,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        dispute: {
          reason: 'Scope approval dispute',
          owner: 'Founder',
          nextStep: 'Send signed approval record',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(health.disputedInvoices).toBe(1);
    expect(health.recommendations.join(' ')).toContain('Resolve 1 invoice dispute');
  });

  it('builds an owner-ready ar health brief', () => {
    const brief = buildARHealthBrief([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 3000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        promise: {
          promisedDate: '2026-06-29',
          note: 'Promised wire',
          createdAt: '2026-06-25T12:00:00.000Z'
        },
        dispute: {
          reason: 'PO missing',
          owner: 'Operations',
          nextStep: 'Send corrected PO package',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(brief).toContain('CollectCue A/R health brief');
    expect(brief).toContain('Score:');
    expect(brief).toContain('Open cash at risk: $3,000.00');
    expect(brief).toContain('Due follow-ups');
    expect(brief).toContain('Missed payment promises');
    expect(brief).toContain('Promised wire');
    expect(brief).toContain('Open disputes');
    expect(brief).toContain('PO missing');
  });

  it('estimates recovery impact for pricing justification', () => {
    const impact = estimateRecoveryImpact({
      invoiceCount: 3,
      openTotal: 3600,
      overdueTotal: 2400,
      criticalCount: 1,
      nextFollowUpDate: '2026-07-01',
      agingBuckets: { current: 1, watch: 0, late: 1, critical: 1 }
    });

    expect(impact.monthlyPrice).toBe(15);
    expect(impact.priority).toBe('high');
    expect(impact.estimatedAdminMinutesSaved).toBe(54);
    expect(impact.summary).toContain('$15.00/month');
  });

  it('builds a structured settlement offer', () => {
    const offer = buildSettlementOffer({
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-1',
      amount: 2400,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: '',
      tone: 'firm'
    }, new Date('2026-07-01T12:00:00'));

    expect(offer.depositAmount).toBe(960);
    expect(offer.remainingBalance).toBe(1440);
    expect(offer.installmentAmount).toBe(480);
    expect(offer.firstInstallmentDate).toBe('2026-07-08');
    expect(offer.finalInstallmentDate).toBe('2026-08-05');
    expect(offer.message).toContain('Settlement option for invoice INV-1');
    expect(offer.message).toContain('Deposit to start: $960.00');
  });

  it('builds a late-fee estimate with a planning disclaimer', () => {
    const estimate = buildLateFeeEstimate({
      clientName: 'Acme',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-LATE-FEE',
      amount: 2000,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'consulting',
      paymentLink: '',
      tone: 'firm'
    }, new Date('2026-07-01T12:00:00'));

    expect(estimate.overdueDays).toBe(30);
    expect(estimate.estimatedFee).toBe(30);
    expect(estimate.totalWithFee).toBe(2030);
    expect(estimate.message).toContain('Monthly rate used: 1.5%');
    expect(estimate.message).toContain('not legal, accounting, or debt-collection advice');
  });

  it('forecasts cash by promise, schedule, follow-up, and dispute blockers', () => {
    const rows = buildCashForecast([
      {
        id: 'promised',
        status: 'overdue',
        clientName: 'Promised Co',
        clientEmail: 'ap@promised.example',
        invoiceNumber: 'INV-P',
        amount: 1200,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm',
        promise: {
          promisedDate: '2026-07-05',
          note: 'Controller promised ACH',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      },
      {
        id: 'scheduled',
        status: 'sent',
        clientName: 'Current Co',
        clientEmail: 'ap@current.example',
        invoiceNumber: 'INV-C',
        amount: 800,
        currency: 'USD',
        dueDate: '2026-07-10',
        workDescription: 'support',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: 'follow-up',
        status: 'overdue',
        clientName: 'Late Co',
        clientEmail: 'ap@late.example',
        invoiceNumber: 'INV-L',
        amount: 600,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'maintenance',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: 'blocked',
        status: 'overdue',
        clientName: 'Blocked Co',
        clientEmail: 'ap@blocked.example',
        invoiceNumber: 'INV-B',
        amount: 2000,
        currency: 'USD',
        dueDate: '2026-06-15',
        workDescription: 'build',
        paymentLink: '',
        tone: 'firm',
        dispute: {
          reason: 'PO missing',
          owner: 'Operations',
          nextStep: 'Send purchase order package',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(rows.map((row) => row.invoiceNumber)).toEqual(['INV-L', 'INV-P', 'INV-C', 'INV-B']);
    expect(rows.at(-1)?.confidence).toBe('blocked');
    expect(rows.find((row) => row.invoiceNumber === 'INV-P')?.expectedDate).toBe('2026-07-05');
    expect(rows.find((row) => row.invoiceNumber === 'INV-C')?.expectedDate).toBe('2026-07-10');
    expect(rows.find((row) => row.invoiceNumber === 'INV-L')?.reason).toContain('needs follow-up');
    expect(rows.find((row) => row.invoiceNumber === 'INV-B')?.reason).toBe('Send purchase order package');
    expect(buildCashForecastCsv(rows)).toContain('client_name,invoice_number,expected_date,amount,currency,confidence,reason');
    expect(buildCashForecastCsv(rows)).toContain('"Promised Co"');
  });

  it('builds a client-facing payment status html page', () => {
    const input = {
      clientName: 'Acme & Sons',
      clientEmail: 'ap@acme.example',
      invoiceNumber: 'INV-HTML',
      amount: 1450,
      currency: 'USD',
      dueDate: '2026-06-01',
      workDescription: 'support <script>',
      paymentLink: 'https://pay.example/inv-html',
      tone: 'firm' as const
    };
    const html = buildClientPaymentStatusPage(input, buildInvoicePlan(input, new Date('2026-07-01T12:00:00')));

    expect(html).toContain('<!doctype html>');
    expect(html).toContain('Invoice INV-HTML');
    expect(html).toContain('$1,450.00');
    expect(html).toContain('Pay invoice INV-HTML');
    expect(html).toContain('support &lt;script&gt;');
    expect(html).not.toContain('support <script>');
  });

  it('builds a billing activation checklist for the revenue gate', () => {
    const checklist = buildBillingActivationChecklist('https://collectcue.netlify.app');

    expect(checklist).toContain('CollectCue billing activation checklist');
    expect(checklist).toContain('Stripe Payment Link');
    expect(checklist).toContain('STRIPE_PAYMENT_LINK_URL');
    expect(checklist).toContain('NEXT_PUBLIC_APP_URL to https://collectcue.netlify.app');
    expect(checklist).toContain('PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV');
  });

  it('builds a payment activation packet for the live billing handoff', () => {
    const packet = buildPaymentActivationPacket('https://collectcue.netlify.app');

    expect(packet).toContain('CollectCue payment activation packet');
    expect(packet).toContain('Payment Link env block');
    expect(packet).toContain('Full Stripe Checkout env block');
    expect(packet).toContain('node scripts/check-env.mjs --require-live-payments');
    expect(packet).toContain('ready_for_live_revenue');
    expect(packet).toContain('PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV');
  });

  it('builds a manual paid-pilot invoice packet while checkout is gated', () => {
    const packet = buildManualPaidPilotPacket([{
      email: 'owner@example.com',
      businessType: 'agency',
      invoiceVolume: '16-50 invoices/month',
      collectionPain: 'Late payments hurt cash flow',
      source: 'test',
      createdAt: '2026-07-02T00:00:00.000Z'
    }], 15, new Date('2026-07-02T12:00:00.000Z'));

    expect(packet).toContain('CollectCue manual paid-pilot invoice packet');
    expect(packet).toContain('Use this only while Stripe Payment Link or Checkout credentials are not configured');
    expect(packet).toContain('CollectCue Pro - first-month paid pilot - $15.00');
    expect(packet).toContain('owner@example.com - invoice-now');
    expect(packet).toContain('Do not say checkout is live');
  });

  it('builds buyer trust and pilot terms for checkout hesitation', () => {
    const packet = buildBuyerTrustPilotTerms('https://collectcue.netlify.app', 15);

    expect(packet).toContain('CollectCue buyer trust and pilot terms packet');
    expect(packet).toContain('Refund and cancellation policy');
    expect(packet).toContain('does not ask buyers to send card numbers');
    expect(packet).toContain('canAcceptLivePayments true');
    expect(packet).toContain('https://collectcue.netlify.app');
  });

  it('builds a database activation packet for Supabase handoff', () => {
    const packet = buildDatabaseActivationPacket('https://collectcue.netlify.app');

    expect(packet).toContain('CollectCue database activation packet');
    expect(packet).toContain('SUPABASE_URL');
    expect(packet).toContain('SUPABASE_SERVICE_ROLE_KEY');
    expect(packet).toContain('supabase/migrations/001_init.sql');
    expect(packet).toContain('Static deploy caveat');
    expect(packet).toContain('databaseMode is supabase');
  });

  it('builds a buyer evaluation brief for trial conversion', () => {
    const brief = buildBuyerEvaluationBrief(buildSamplePortfolio(), new Date('2026-07-01T12:00:00.000Z'));

    expect(brief).toContain('CollectCue buyer evaluation brief');
    expect(brief).toContain('What to evaluate in the first 10 minutes');
    expect(brief).toContain('Best proof artifacts to send a buyer');
    expect(brief).toContain('Plan: CollectCue Pro at $15.00/month');
    expect(brief).toContain('Go/no-go decision');
  });

  it('builds a first-run action plan for immediate buyer activation', () => {
    const plan = buildFirstRunActionPlan(buildSamplePortfolio(new Date('2026-07-01T12:00:00.000Z')), new Date('2026-07-01T12:00:00.000Z'));

    expect(plan).toContain('CollectCue first 15-minute action plan');
    expect(plan).toContain('Minute 0-5: choose the money to chase first');
    expect(plan).toContain('Minute 5-10: send the first batch');
    expect(plan).toContain('Minute 10-15: create the owner proof packet');
    expect(plan).toContain('Subscription decision');
    expect(plan).toContain('Upgrade is justified');
  });

  it('builds an owner weekly report across health, forecast, and clients', () => {
    const report = buildOwnerWeeklyReport([
      {
        id: '1',
        status: 'overdue',
        clientName: 'Acme',
        clientEmail: 'ap@acme.example',
        invoiceNumber: 'INV-1',
        amount: 1000,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'consulting',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: '2',
        status: 'overdue',
        clientName: 'Beta',
        clientEmail: 'ap@beta.example',
        invoiceNumber: 'INV-2',
        amount: 2000,
        currency: 'USD',
        dueDate: '2026-06-15',
        workDescription: 'support',
        paymentLink: '',
        tone: 'firm',
        dispute: {
          reason: 'PO missing',
          owner: 'Operations',
          nextStep: 'Send PO package',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(report).toContain('CollectCue owner weekly report');
    expect(report).toContain('Executive summary');
    expect(report).toContain('Open cash at risk: $3,000.00');
    expect(report).toContain('Blocked cash: $2,000.00');
    expect(report).toContain('Cash forecast');
    expect(report).toContain('Highest-risk clients');
    expect(report).toContain('Live checkout remains blocked');
  });

  it('builds a polished owner dashboard html report', () => {
    const html = buildOwnerDashboardHtml(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(html).toContain('<title>CollectCue owner dashboard</title>');
    expect(html).toContain('CollectCue owner dashboard');
    expect(html).toContain('A/R health');
    expect(html).toContain('Highest-risk clients');
    expect(html).toContain('Cash forecast');
    expect(html).toContain('Northstar Dental');
    expect(html).toContain('$10,100.00');
  });

  it('builds a final notice demand letter for serious overdue invoices', () => {
    const letter = buildFinalNoticeDemandLetter(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(letter).toContain('CollectCue final notice demand letter');
    expect(letter).toContain('Final notice: payment required by 2026-07-06');
    expect(letter).toContain('Northstar Dental');
    expect(letter).toContain('INV-DEMO-401');
    expect(letter).toContain('$4,200.00');
    expect(letter).toContain('pause additional work');
    expect(letter).toContain('not legal advice');
  });

  it('builds an owner escalation memo by collection lane', () => {
    const memo = buildEscalationMemo([
      {
        id: 'dispute',
        status: 'overdue',
        clientName: 'Blocked Co',
        clientEmail: 'ap@blocked.example',
        invoiceNumber: 'INV-BLOCK',
        amount: 1900,
        currency: 'USD',
        dueDate: '2026-06-01',
        workDescription: 'support',
        paymentLink: '',
        tone: 'firm',
        dispute: {
          reason: 'PO mismatch',
          owner: 'Operations',
          nextStep: 'Send corrected PO',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      },
      {
        id: 'promise',
        status: 'overdue',
        clientName: 'Missed Promise',
        clientEmail: 'ap@promise.example',
        invoiceNumber: 'INV-PROMISE',
        amount: 1200,
        currency: 'USD',
        dueDate: '2026-06-10',
        workDescription: 'implementation',
        paymentLink: '',
        tone: 'firm',
        promise: {
          promisedDate: '2026-06-29',
          note: 'Controller promised ACH',
          createdAt: '2026-06-25T12:00:00.000Z'
        }
      },
      {
        id: 'final',
        status: 'overdue',
        clientName: 'Final Notice',
        clientEmail: 'ap@final.example',
        invoiceNumber: 'INV-FINAL',
        amount: 3400,
        currency: 'USD',
        dueDate: '2026-05-20',
        workDescription: 'retainer',
        paymentLink: '',
        tone: 'firm'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(memo.summary).toContain('3 open invoices sorted into escalation lanes');
    expect(memo.blockedDisputeCount).toBe(1);
    expect(memo.brokenPromiseCount).toBe(1);
    expect(memo.finalNoticeCount).toBe(1);
    expect(memo.items[0].lane).toBe('pause_dispute');
    expect(memo.message).toContain('CollectCue escalation memo');
    expect(memo.message).toContain('Send final notice');
  });

  it('round-trips a workspace snapshot with queue metadata', () => {
    const json = buildWorkspaceSnapshotJson([
      {
        id: 'snapshot-1',
        status: 'overdue',
        clientName: 'Snapshot Client',
        clientEmail: 'ap@snapshot.example',
        invoiceNumber: 'INV-SNAP',
        amount: 1800,
        currency: 'USD',
        dueDate: '2026-06-10',
        workDescription: 'monthly service',
        paymentLink: 'https://pay.example/snap',
        tone: 'firm',
        promise: {
          promisedDate: '2026-07-03',
          note: 'Controller promised ACH',
          createdAt: '2026-07-01T12:00:00.000Z'
        },
        dispute: {
          reason: 'PO missing',
          owner: 'Operations',
          nextStep: 'Send PO package',
          createdAt: '2026-07-01T12:00:00.000Z'
        }
      }
    ], new Date('2026-07-01T12:00:00'));

    const result = parseWorkspaceSnapshotJson(json, new Date('2026-07-01T12:00:00'));

    expect(json).toContain('"app": "CollectCue"');
    expect(result.error).toBeUndefined();
    expect(result.invoices).toHaveLength(1);
    expect(result.invoices[0].invoiceNumber).toBe('INV-SNAP');
    expect(result.invoices[0].promise?.note).toContain('Controller');
    expect(result.invoices[0].dispute?.nextStep).toBe('Send PO package');
  });

  it('builds a realistic sample portfolio for first-run demos', () => {
    const portfolio = buildSamplePortfolio(new Date('2026-07-01T12:00:00'));
    const health = scoreARHealth(portfolio, new Date('2026-07-01T12:00:00'));
    const memo = buildEscalationMemo(portfolio, new Date('2026-07-01T12:00:00'));

    expect(portfolio).toHaveLength(4);
    expect(portfolio.some((invoice) => invoice.promise)).toBe(true);
    expect(portfolio.some((invoice) => invoice.dispute)).toBe(true);
    expect(health.brokenPromises).toBe(1);
    expect(health.disputedInvoices).toBe(1);
    expect(memo.finalNoticeCount).toBe(1);
    expect(memo.scheduledCount).toBe(1);
  });

  it('builds a collections policy from current portfolio risk', () => {
    const policy = buildCollectionsPolicy(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(policy.riskPosture).toBe('strict');
    expect(policy.summary).toContain('4 open invoices');
    expect(policy.policyText).toContain('CollectCue collections policy');
    expect(policy.policyText).toContain('Follow-up cadence');
    expect(policy.policyText).toContain('not legal, accounting, or debt-collection advice');
  });

  it('builds a prioritized collections call list csv', () => {
    const csv = buildCollectionsCallListCsv([
      {
        id: 'late-small',
        status: 'overdue',
        clientName: 'Late Small',
        clientEmail: 'late@example.com',
        invoiceNumber: 'INV-LATE',
        amount: 500,
        currency: 'USD',
        dueDate: '2026-06-20',
        workDescription: 'support',
        paymentLink: '',
        tone: 'firm'
      },
      {
        id: 'critical-large',
        status: 'overdue',
        clientName: 'Critical Large',
        clientEmail: 'critical@example.com',
        invoiceNumber: 'INV-CRIT',
        amount: 3500,
        currency: 'USD',
        dueDate: '2026-05-15',
        workDescription: 'implementation',
        paymentLink: '',
        tone: 'firm'
      }
    ], new Date('2026-07-01T12:00:00'));

    expect(csv).toContain('priority,client_name,client_email,invoice_number,amount,currency,due_date,days_overdue,risk,status,next_action,call_script');
    expect(csv.split('\n')[1]).toContain('"Critical Large"');
    expect(csv).toContain('"Hi Critical Large, this is a quick call about invoice INV-CRIT');
  });

  it('builds a recovery value report for pricing justification', () => {
    const report = buildRecoveryValueReport({
      invoiceCount: 4,
      openTotal: 4200,
      overdueTotal: 3100,
      criticalCount: 1,
      nextFollowUpDate: '2026-07-01',
      agingBuckets: { current: 1, watch: 1, late: 1, critical: 1 }
    });

    expect(report).toContain('CollectCue recovery value report');
    expect(report).toContain('Plan price: $15.00/month');
    expect(report).toContain('Open cash at risk: $4,200.00');
    expect(report).toContain('Estimated admin time saved:');
    expect(report).toContain('one recovered invoice can justify the subscription');
  });

  it('builds a buyer-facing roi proposal for subscription justification', () => {
    const proposal = buildRoiProposal({
      invoiceCount: 4,
      openTotal: 4200,
      overdueTotal: 3100,
      criticalCount: 1,
      nextFollowUpDate: '2026-07-01',
      agingBuckets: { current: 1, watch: 1, late: 1, critical: 1 }
    });

    expect(proposal).toContain('CollectCue ROI proposal');
    expect(proposal).toContain('Subscription case');
    expect(proposal).toContain('Payback math');
    expect(proposal).toContain('Pro price: $15.00/month ($180.00/year)');
    expect(proposal).toContain('Recovering 1% of tracked open A/R equals $42.00.');
    expect(proposal).toContain('Recommendation');
  });

  it('builds an owner-ready collections playbook', () => {
    const playbook = buildCollectionsPlaybook(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(playbook).toContain('CollectCue collections playbook');
    expect(playbook).toContain('Operating cadence');
    expect(playbook).toContain('Today snapshot');
    expect(playbook).toContain('Escalation rules');
    expect(playbook).toContain('Highest-priority accounts');
    expect(playbook).toContain('Subscription value');
    expect(playbook).toContain('Plan price: $15.00/month');
  });

  it('builds a 30-day collections roadmap with reminders, calls, promises, and blockers', () => {
    const csv = buildCollectionsRoadmapCsv(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(csv).toContain('scheduled_date,channel,client_name,client_email,invoice_number,amount,currency,risk,status,action,owner_note');
    expect(csv).toContain('"phone"');
    expect(csv).toContain('"promise_check"');
    expect(csv).toContain('"blocker_resolution"');
    expect(csv).toContain('"INV-DEMO-401"');
    expect(csv).toContain('"Call and prepare escalation"');
  });

  it('builds a crm task csv for importing collection work into sales tools', () => {
    const csv = buildCrmTaskCsv(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(csv).toContain('task_title,client_name,client_email,invoice_number');
    expect(csv).toContain('Final notice: Northstar Dental INV-DEMO-401');
    expect(csv).toContain('promise_follow_up');
    expect(csv).toContain('resolve_blocker');
    expect(csv).toContain('email_subject');
  });

  it('imports invoice rows from common csv exports', () => {
    const result = parseInvoiceCsvRows([
      'client_name,client_email,invoice_number,amount,currency,due_date,description,tone',
      '"Acme, Inc.",ap@acme.example,INV-88,"$1,250.50",USD,2026-06-15,"Design retainer, June",executive',
      'Broken Co,,INV-99,0,USD,2026-06-15,Missing amount,firm'
    ].join('\n'), new Date('2026-07-01T12:00:00'));

    expect(result.invoices).toHaveLength(1);
    expect(result.skippedRows).toBe(1);
    expect(result.invoices[0].clientName).toBe('Acme, Inc.');
    expect(result.invoices[0].amount).toBe(1250.5);
    expect(result.invoices[0].workDescription).toBe('Design retainer, June');
    expect(result.invoices[0].tone).toBe('executive');
    expect(result.invoices[0].status).toBe('overdue');
  });

  it('builds an import readiness report with row-level fixes', () => {
    const report = buildImportReadinessReport([
      'client_name,client_email,invoice_number,amount,currency,due_date,description,tone',
      'Acme,ap@acme.example,INV-88,1250,USD,2026-06-15,Design retainer,executive',
      'Broken Co,,INV-99,0,USD,2026-06-15,Missing amount,firm',
      ',ap@missing.example,,250,USD,not-a-date,Missing fields,firm'
    ].join('\n'), new Date('2026-07-01T12:00:00'));

    expect(report.readyRows).toBe(1);
    expect(report.skippedRows).toBe(2);
    expect(report.rows[1].issues).toContain('missing positive amount');
    expect(report.reportText).toContain('CollectCue import readiness report');
    expect(report.reportText).toContain('Importer would create: 1 invoice records');
    expect(report.reportText).toContain('Fix: missing client/customer name; missing invoice number; missing due date in YYYY-MM-DD format');
  });

  it('builds an accounting import guide for common invoice exports', () => {
    const guide = buildAccountingImportGuide();

    expect(guide).toContain('CollectCue accounting import guide');
    expect(guide).toContain('QuickBooks');
    expect(guide).toContain('Stripe');
    expect(guide).toContain('FreshBooks/Xero/Wave');
    expect(guide).toContain('client_name,client_email,invoice_number,amount,currency,due_date,description,tone');
    expect(guide).toContain('amount, balance, total, amountdue');
  });
});

describe('client risk register', () => {
  it('builds a sorted blocker-aware client risk register and csv export', () => {
    const invoices = buildSamplePortfolio(new Date('2026-07-01T12:00:00'));
    const rows = buildClientRiskRegister(invoices, new Date('2026-07-01T12:00:00'));
    const csv = buildClientRiskRegisterCsv(invoices, new Date('2026-07-01T12:00:00'));

    expect(rows).toHaveLength(4);
    expect(rows[0]).toMatchObject({
      clientName: 'Cedar Contracting',
      highestRisk: 'critical',
      openDisputes: 1
    });
    expect(rows.some((row) => row.clientName === 'Northstar Dental' && row.overdueTotal === 4200)).toBe(true);
    expect(rows.some((row) => row.clientName === 'Harbor Studio' && row.missedPromises === 1)).toBe(true);
    expect(rows.some((row) => row.clientName === 'Cedar Contracting' && row.openDisputes === 1)).toBe(true);
    expect(csv).toContain('client_name,client_email,invoice_count,open_total,overdue_total,highest_risk,missed_promises,open_disputes,next_action,risk_reason');
    expect(csv).toContain('"Northstar Dental"');
    expect(csv).toContain('1 missed promise');
    expect(csv).toContain('1 open dispute');
  });

  it('builds client statement html for open customer accounts', () => {
    const html = buildClientStatementsHtml(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(html).toContain('<title>CollectCue client statements</title>');
    expect(html).toContain('Client statements');
    expect(html).toContain('Northstar Dental');
    expect(html).toContain('INV-DEMO-401');
    expect(html).toContain('$4,200.00');
    expect(html).toContain('38 days overdue');
  });

  it('builds a client-facing payment request page for open invoices', () => {
    const html = buildClientPaymentRequestHtml(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(html).toContain('<title>Payment request</title>');
    expect(html).toContain('Payment request');
    expect(html).toContain('Open total');
    expect(html).toContain('Northstar Dental - INV-DEMO-401');
    expect(html).toContain('Open blocker');
    expect(html).toContain('Payment promise');
    expect(html).toContain('$10,100.00');
  });
});

describe('aging report', () => {
  it('builds standard ar aging buckets and csv export', () => {
    const invoices = buildSamplePortfolio(new Date('2026-07-01T12:00:00'));
    const report = buildAgingReport(invoices, new Date('2026-07-01T12:00:00'));
    const csv = buildAgingReportCsv(invoices, new Date('2026-07-01T12:00:00'));

    expect(report.rows).toHaveLength(4);
    expect(report.rows[0]).toMatchObject({ clientName: 'Northstar Dental', bucket: '31_60', daysOverdue: 38 });
    expect(report.totals.current).toBe(950);
    expect(report.totals['1_30']).toBe(4950);
    expect(report.totals['31_60']).toBe(4200);
    expect(csv).toContain('client_name,client_email,invoice_number,due_date,days_overdue,aging_bucket,amount,currency,status');
    expect(csv).toContain('"INV-DEMO-401"');
    expect(csv).toContain('"31_60"');
  });
});

describe('ar kpi scorecard', () => {
  it('builds an owner-ready scorecard with dso proxy and blocked cash', () => {
    const scorecard = buildARKpiScorecard(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(scorecard.invoiceCount).toBe(4);
    expect(scorecard.overdueTotal).toBe(9150);
    expect(scorecard.blockedCash).toBe(3100);
    expect(scorecard.promisedCash).toBe(1850);
    expect(scorecard.dsoProxyDays).toBeGreaterThan(20);
    expect(scorecard.scorecardText).toContain('CollectCue A/R KPI scorecard');
    expect(scorecard.scorecardText).toContain('DSO proxy');
    expect(scorecard.scorecardText).toContain('Owner action');
  });
});

describe('assistant handoff sop', () => {
  it('builds a daily operating handoff for helpers and bookkeepers', () => {
    const sop = buildAssistantHandoffSop(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(sop.openInvoiceCount).toBe(4);
    expect(sop.dueActionCount).toBeGreaterThan(0);
    expect(sop.callCount).toBe(3);
    expect(sop.blockedCount).toBe(1);
    expect(sop.promisedCount).toBe(1);
    expect(sop.sopText).toContain('CollectCue assistant handoff SOP');
    expect(sop.sopText).toContain('Morning checklist');
    expect(sop.sopText).toContain('Priority calls');
    expect(sop.sopText).toContain('Blockers to resolve');
  });
});

describe('payment plan schedule', () => {
  it('builds deposit and installment rows for overdue invoices', () => {
    const invoices = buildSamplePortfolio(new Date('2026-07-01T12:00:00'));
    const rows = buildPaymentPlanSchedule(invoices, new Date('2026-07-01T12:00:00'));
    const csv = buildPaymentPlanScheduleCsv(invoices, new Date('2026-07-01T12:00:00'));

    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({
      clientName: 'Northstar Dental',
      invoiceNumber: 'INV-DEMO-401',
      depositAmount: 1680,
      depositDueDate: '2026-07-03',
      firstInstallmentDueDate: '2026-07-17',
      finalInstallmentDueDate: '2026-08-14'
    });
    expect(rows.every((row) => row.daysOverdue > 0)).toBe(true);
    expect(csv).toContain('client_name,client_email,invoice_number,amount,currency,deposit_amount,deposit_due_date');
    expect(csv).toContain('"INV-DEMO-401"');
    expect(csv).toContain('"Offer plan only with written acceptance');
  });
});

describe('weekly review packet', () => {
  it('builds a renewal-ready weekly collections review', () => {
    const packet = buildWeeklyReviewPacket(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(packet).toContain('CollectCue weekly collections review packet');
    expect(packet).toContain('Owner summary');
    expect(packet).toContain('Next-week operating plan');
    expect(packet).toContain('Priority owner decisions');
    expect(packet).toContain('Renewal and value note');
    expect(packet).toContain('Closeout checklist');
    expect(packet).toContain('$15.00/month');
  });
});

describe('compliance review', () => {
  it('flags escalation language risks before sending collection messages', () => {
    const review = buildComplianceReview(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(review.reviewLevel).toBe('caution');
    expect(review.finalNoticeReadyCount).toBe(1);
    expect(review.disputeHoldCount).toBe(1);
    expect(review.missedPromiseCount).toBe(1);
    expect(review.reviewText).toContain('CollectCue collections compliance review');
    expect(review.reviewText).toContain('Send-before checklist');
    expect(review.reviewText).toContain('Dispute and blocker hold list');
    expect(review.reviewText).toContain('not legal, accounting, or debt-collection advice');
  });
});

describe('handoff bundle', () => {
  it('combines owner, assistant, forecast, compliance, and value notes', () => {
    const bundle = buildHandoffBundle(buildSamplePortfolio(new Date('2026-07-01T12:00:00')), new Date('2026-07-01T12:00:00'));

    expect(bundle).toContain('CollectCue owner/bookkeeper handoff bundle');
    expect(bundle).toContain('Executive snapshot');
    expect(bundle).toContain('Immediate next steps');
    expect(bundle).toContain('Priority call list preview');
    expect(bundle).toContain('Compliance checkpoints');
    expect(bundle).toContain('Assistant handoff summary');
    expect(bundle).toContain('Subscription value note');
  });
});
