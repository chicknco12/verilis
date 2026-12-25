import Policy from '@/components/virellis/Policy'
import { pageMeta } from '@/lib/virellis/meta'

export const metadata = pageMeta('/terms', 'Website Terms and Conditions', 'Read the terms for using Virellis resources, requesting an introductory call and exploring consulting services.')

const sections = [
  ['Using this site', 'Use this website for lawful purposes. Please respect other people’s privacy, submit accurate details and avoid sending spam or interfering with the website or its forms.'],
  ['Consulting and discovery calls', 'Website examples and checklists provide general information. They cannot account for your business circumstances. Outcomes depend on your systems, decisions and resources.',
    'A discovery call request proposes a time. Virellis confirms availability by email. Submitting the form does not create a consulting agreement or trigger a charge.'],
  ['Pricing and scope', 'Prices on this site are in Canadian dollars. We confirm scope, fees, applicable taxes, timing and any third-party costs in writing before paid work begins. Implementation and software subscriptions are separate unless expressly included.',
    'A signed agreement governs paid engagements and takes precedence over website descriptions. Changes to website pricing do not change an existing agreement.'],
  ['Content and downloads', 'Virellis and its licensors retain rights in the website, branding and resources. You may download, print and share the readiness checklist within your organisation. Please ask before republishing, reselling or using our branding.'],
  ['Availability and third parties', 'We work to keep information accurate, but website content and availability can change. Other websites and software providers have their own terms and privacy practices. Review them before sharing information.'],
  ['Responsibility and governing law', 'To the extent permitted by law, Virellis excludes liability for indirect losses arising from use of general website information. These terms do not limit rights or remedies that cannot legally be excluded.',
    'The laws of Alberta and applicable federal laws of Canada govern these website terms, subject to mandatory protections that apply where you live. Revisions apply to future use from the date posted.'],
]

export default function TermsPage() {
  return <Policy title="Terms and conditions" summary="These terms cover visits to vrls.ca, use of our downloadable resources and requests for an introductory conversation." sections={sections} />
}
