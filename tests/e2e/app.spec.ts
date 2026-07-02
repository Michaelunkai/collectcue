import { expect, test } from '@playwright/test';

test('publishes buyer trust metadata and install manifest', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://collectcue.netlify.app');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /CollectCue/);
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(jsonLd).toContain('"@type":"SoftwareApplication"');
  expect(jsonLd).toContain('"price":"15"');

  const manifestResponse = await page.request.get('/manifest.webmanifest');
  expect(manifestResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest.name).toBe('CollectCue');
  expect(manifest.display).toBe('standalone');
});

test('workspace generates collection plan and shows paid path', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/');
  await expect(page.getByText('CollectCue').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Build a collection plan' })).toBeVisible();
  await page.getByRole('button', { name: /Generate plan/i }).click();
  await expect(page.getByRole('heading', { name: 'Reminder sequence' })).toBeVisible();
  await expect(page.getByText(/7 days overdue -/).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Email/i }).first()).toHaveAttribute('href', /mailto:ap%40acme\.example\?subject=/);
  await expect(page.getByRole('heading', { name: 'Settlement offer worksheet' })).toBeVisible();
  await expect(page.getByText(/\$960\.00 upfront/i)).toBeVisible();
  const [settlementDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export offer/i }).click()
  ]);
  expect(settlementDownload.suggestedFilename()).toBe('collectcue-INV-1042-settlement-offer.txt');
  await expect(page.getByRole('heading', { name: 'Late-fee estimate' })).toBeVisible();
  const [lateFeeDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export estimate/i }).click()
  ]);
  expect(lateFeeDownload.suggestedFilename()).toBe('collectcue-INV-1042-late-fee-estimate.txt');
  const [clientStatusDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Client page/i }).click()
  ]);
  expect(clientStatusDownload.suggestedFilename()).toBe('collectcue-INV-1042-client-status.html');
  await page.getByRole('button', { name: /Save current invoice/i }).click();
  await expect(page.getByRole('heading', { name: 'Collection queue' })).toBeVisible();
  await expect(page.getByText(/1 invoice tracked locally/i)).toBeVisible();
  const [snapshotDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export backup/i }).click()
  ]);
  expect(snapshotDownload.suggestedFilename()).toBe('collectcue-workspace-snapshot.json');
  await page.getByPlaceholder(/CollectCue workspace snapshot/i).fill(JSON.stringify({
    app: 'CollectCue',
    version: 1,
    exportedAt: '2026-07-01T12:00:00.000Z',
    invoices: [{
      id: 'restored-1',
      status: 'overdue',
      clientName: 'Restored Client',
      clientEmail: 'ap@restored.example',
      invoiceNumber: 'INV-RESTORE',
      amount: 1800,
      currency: 'USD',
      dueDate: '2026-06-10',
      workDescription: 'restored services',
      paymentLink: '',
      tone: 'firm'
    }]
  }));
  await page.getByRole('button', { name: /Restore backup/i }).click();
  await expect(page.getByText(/Restored 1 invoice/i)).toBeVisible();
  await expect(page.getByText('Restored Client - INV-RESTORE').first()).toBeVisible();
  await page.getByRole('button', { name: /Load demo portfolio/i }).click();
  await expect(page.getByText(/Loaded a 4-invoice demo portfolio/i)).toBeVisible();
  await expect(page.getByText(/4 invoices tracked locally/i)).toBeVisible();
  await expect(page.getByText(/Northstar Dental/i).first()).toBeVisible();
  await expect(page.getByText(/Harbor Studio/i).first()).toBeVisible();
  await expect(page.getByText(/Today's collection actions/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export actions/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Mail merge/i })).toBeVisible();
  const [callListDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Call list/i }).click()
  ]);
  expect(callListDownload.suggestedFilename()).toBe('collectcue-collections-call-list.csv');
  await expect(page.getByRole('heading', { name: 'A/R health score' })).toBeVisible();
  await expect(page.getByText(/Receivables need attention|Cash collection is at risk|Collection risk is urgent/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export brief/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Owner report/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Weekly packet/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Handoff bundle/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Escalation memo' })).toBeVisible();
  await expect(page.getByText(/sorted into escalation lanes/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export memo/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Collections policy' })).toBeVisible();
  await expect(page.getByText(/recommended policy posture/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export policy/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Compliance review' })).toBeVisible();
  await expect(page.getByText(/before sending escalation language/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export review/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cash forecast' })).toBeVisible();
  await expect(page.getByText(/Expected cash timing/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /Export forecast/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Client account summary' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Export clients/i })).toBeVisible();
  await expect(page.getByText(/Next: Send the/i).last()).toBeVisible();
  await expect(page.getByRole('button', { name: /Remove INV-DEMO-401/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Export queue/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Queue calendar/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Copy sequence/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Export packet/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Copy plan link/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Payment promise tracker' })).toBeVisible();
  const promiseTracker = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Payment promise tracker' }) });
  await page.getByLabel('Promise note').fill('Client promised ACH payment Friday');
  await promiseTracker.getByRole('button', { name: /Log promise/i }).click();
  await expect(page.getByText(/Promise: .*Client promised ACH payment Friday/i)).toBeVisible();
  const promiseExportButton = page.getByRole('button', { name: /^Export promises$/ });
  await promiseExportButton.scrollIntoViewIfNeeded();
  const [promiseDownload] = await Promise.all([
    page.waitForEvent('download'),
    promiseExportButton.click({ force: true })
  ]);
  expect(promiseDownload.suggestedFilename()).toBe('collectcue-payment-promises.txt');
  await expect(page.getByRole('heading', { name: 'Dispute blocker tracker' })).toBeVisible();
  const disputeTracker = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Dispute blocker tracker' }) });
  await page.getByLabel('Dispute reason').fill('Client says PO is missing');
  await page.getByLabel('Resolution owner').fill('Operations');
  await page.getByLabel('Next resolution step').fill('Send corrected PO package');
  await disputeTracker.getByRole('button', { name: /Log dispute/i }).click();
  await expect(page.getByText(/Dispute: Client says PO is missing/i)).toBeVisible();
  const [disputeDownload] = await Promise.all([
    page.waitForEvent('download'),
    disputeTracker.getByRole('button', { name: /Export disputes/i }).click()
  ]);
  expect(disputeDownload.suggestedFilename()).toBe('collectcue-disputes.txt');
  await page.getByRole('button', { name: /^Paid$/i }).first().click();
  await expect(page.getByRole('button', { name: /^Reopen$/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Recovery value snapshot' })).toBeVisible();
  await expect(page.getByText(/cover the \$15/i)).toBeVisible();
  const [valueReportDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Value report/i }).click()
  ]);
  expect(valueReportDownload.suggestedFilename()).toBe('collectcue-recovery-value-report.txt');
  const [buyerBriefDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Buyer brief/i }).click()
  ]);
  expect(buyerBriefDownload.suggestedFilename()).toBe('collectcue-buyer-evaluation-brief.txt');
  const [firstRunDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /15-min plan/i }).click()
  ]);
  expect(firstRunDownload.suggestedFilename()).toBe('collectcue-first-15-minute-action-plan.txt');
  await expect(page.getByText('CollectCue Pro - $15/month')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Readiness status' })).toBeVisible();
  const [billingDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Billing checklist/i }).click()
  ]);
  expect(billingDownload.suggestedFilename()).toBe('collectcue-billing-activation-checklist.txt');
  const [paymentPacketDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Payment packet/i }).click()
  ]);
  expect(paymentPacketDownload.suggestedFilename()).toBe('collectcue-payment-activation-packet.txt');
  const [databasePacketDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Database packet/i }).click()
  ]);
  expect(databasePacketDownload.suggestedFilename()).toBe('collectcue-database-activation-packet.txt');
  const [paidPilotDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Paid pilot packet/i }).click()
  ]);
  expect(paidPilotDownload.suggestedFilename()).toBe('collectcue-manual-paid-pilot-invoice-packet.txt');
  const [trustPacketDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Trust packet/i }).click()
  ]);
  expect(trustPacketDownload.suggestedFilename()).toBe('collectcue-buyer-trust-pilot-terms.txt');
  await page.getByLabel('Work email').fill('owner@example.com');
  await page.getByRole('button', { name: /Save lead/i }).click();
  await expect(page.getByText(/purchase-intent lead|Saved locally/i)).toBeVisible();
  const [leadDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export leads/i }).click()
  ]);
  expect(leadDownload.suggestedFilename()).toBe('collectcue-purchase-intent-leads.csv');
  const [leadPacketDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Follow-up packet/i }).click()
  ]);
  expect(leadPacketDownload.suggestedFilename()).toBe('collectcue-paid-beta-follow-up-packet.txt');
  const [leadSalesKitDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Sales kit/i }).click()
  ]);
  expect(leadSalesKitDownload.suggestedFilename()).toBe('collectcue-lead-sales-kit.txt');
});

test('exports the client risk register from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Client risk register' })).toBeVisible();
  await expect(page.getByText('client risk rows with overdue exposure')).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export risk register' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-client-risk-register.csv');
});

test('exports client statements from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Client account summary' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export statements' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-client-statements.html');
});

test('exports a client payment request page from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Client account summary' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Payment request' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-payment-request.html');
});

test('exports an ar aging report from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'A/R aging report' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export aging' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-aging-report.csv');
});

test('exports an ar kpi scorecard from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'A/R KPI scorecard' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export scorecard' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-ar-kpi-scorecard.txt');
});

test('exports an assistant handoff sop from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Assistant handoff SOP' })).toBeVisible();
  await expect(page.getByText(/ready for assistant handoff/i)).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export SOP' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-assistant-handoff-sop.txt');
});

test('exports a payment plan schedule from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Payment plan schedule' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export plans' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-payment-plan-schedule.csv');
});

test('checkout reports missing Stripe activation gate', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Start Pro/i }).click();
  await expect(page.locator('#pricing').getByText(/Stripe env vars/i)).toBeVisible();
  await expect(page.locator('#paid-beta').getByText(/Leave a work email below/i)).toBeVisible();
  await expect(page.getByLabel('Work email')).toBeFocused();
});

test('exports an roi proposal from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Recovery value snapshot' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'ROI proposal' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-roi-proposal.txt');
});

test('exports a collections playbook from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Recovery value snapshot' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Playbook' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-collections-playbook.txt');
});

test('exports an owner dashboard html report from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'A/R health score' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Dashboard' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-owner-dashboard.html');
});

test('exports a weekly review packet from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'A/R health score' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Weekly packet' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-weekly-review-packet.txt');
});

test('exports an owner bookkeeper handoff bundle from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'A/R health score' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Handoff bundle' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-handoff-bundle.txt');
});

test('exports a final notice demand letter from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Escalation memo' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Final notice' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-final-notice-demand-letter.txt');
});

test('exports a compliance review from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByRole('heading', { name: 'Compliance review' })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export review' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-compliance-review.txt');
});

test('exports a 30-day collections roadmap from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByText(/Today's collection actions/i)).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '30-day roadmap' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-30-day-collections-roadmap.csv');
});

test('exports crm tasks from the demo portfolio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load demo portfolio' }).click();
  await expect(page.getByText(/Today's collection actions/i)).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'CRM tasks' }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-crm-tasks.csv');
});

test('workspace imports invoice csv into queue', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Sample CSV/i })).toBeVisible();
  await page.getByRole('button', { name: /Import queue/i }).click();
  await expect(page.getByText(/Imported 1 invoice/i)).toBeVisible();
  await expect(page.getByText('Northstar Dental', { exact: true }).last()).toBeVisible();
  await expect(page.getByText(/INV-2026-41/).last()).toBeVisible();
  await expect(page.getByText(/Cash at risk/i)).toBeVisible();
});

test('exports the accounting import guide from the import panel', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Import guide/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Import report/i })).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /Import guide/i }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('collectcue-accounting-import-guide.txt');
  const reportDownloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /Import report/i }).click();
  const reportDownload = await reportDownloadPromise;

  expect(reportDownload.suggestedFilename()).toBe('collectcue-import-readiness-report.txt');
});
