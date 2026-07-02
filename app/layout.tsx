import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://collectcue.netlify.app'),
  title: {
    default: 'CollectCue - Invoice follow-up workspace',
    template: '%s | CollectCue'
  },
  description: 'Invoice follow-up and overdue-payment reminder workspace for freelancers, agencies, bookkeepers, contractors, and small businesses.',
  applicationName: 'CollectCue',
  keywords: [
    'invoice follow-up',
    'overdue invoice reminders',
    'accounts receivable',
    'collections workflow',
    'small business cash flow',
    'payment reminder software'
  ],
  authors: [{ name: 'CollectCue' }],
  creator: 'CollectCue',
  publisher: 'CollectCue',
  category: 'business software',
  openGraph: {
    title: 'CollectCue - Invoice follow-up workspace',
    description: 'Turn overdue invoices into reminder emails, email drafts, call scripts, payment-plan offers, queue exports, and follow-up calendars.',
    url: 'https://collectcue.netlify.app',
    siteName: 'CollectCue',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'CollectCue - Invoice follow-up workspace',
    description: 'Turn overdue invoices into a send-ready collection workflow.'
  },
  alternates: {
    canonical: '/'
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CollectCue',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://collectcue.netlify.app',
    description: 'Invoice follow-up and overdue-payment reminder workspace for freelancers, agencies, bookkeepers, contractors, and small businesses.',
    offers: {
      '@type': 'Offer',
      price: '15',
      priceCurrency: 'USD',
      availability: 'https://schema.org/PreOrder',
      url: 'https://collectcue.netlify.app'
    },
    featureList: [
      'Overdue invoice reminder sequence generation',
      'Accounts receivable queue exports',
      'Client payment request pages',
      'Owner weekly reports',
      'Paid-beta lead capture'
    ]
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
