import Policy from '@/components/virellis/Policy'
import { pageMeta } from '@/lib/virellis/meta'

export const metadata = pageMeta('/privacy-policy', 'Website Privacy Policy', 'How Virellis handles website visits, discovery call requests and optional analytics, and how to ask about your personal information.')

const sections = [
  ['When you contact us',
    'We collect your name, email address, service choice and message. You can also tell us your organisation and preferred call time. We use these details to respond, arrange an online meeting, assess whether we can help and follow up about your enquiry.',
    'Sending an enquiry does not subscribe you to marketing emails. Please leave out passwords, payment details and confidential information about customers, staff or patients.'],
  ['Hosting and processing outside Canada',
    'Netlify hosts this website and receives, filters and stores website form submissions for us. Its infrastructure may process or store information in the United States. Information processed there may be subject to local laws and lawful access by authorities.',
    'Our email provider processes correspondence, including any message you send using an email link. Hosting providers may process technical details such as IP address, browser information, requested pages and timestamps to operate and protect the site.',
    'For information about our policies for providers outside Canada, contact the Virellis privacy contact at hello@vrls.ca. We share information with providers as needed to deliver these services and where required by law.'],
  ['Privacy choices and optional analytics',
    'We use browser storage to remember whether you allow optional analytics. You can change your choice at any time using Privacy settings in the footer. Clearing site data resets the choice. The site works if you decline.',
    'If you allow analytics, we count visits by page category, checklist downloads and successful enquiry submissions. We can also record a broad source such as LinkedIn from a campaign link. The source lasts for the browser tab session. We send these counts to our website host without attaching your form answers, search terms or a visitor ID. The host may process standard request information.',
    'We do not use advertising cookies. Site searches and checklist answers stay on your device. If you email us a completed checklist, we handle it as correspondence.'],
  ['Retention and access',
    'We keep enquiries and related correspondence for as long as needed to respond, manage follow-up and meet applicable recordkeeping obligations. When those purposes end, the information should be securely deleted or anonymised. Hosting and technical logs are also subject to provider retention settings.',
    'To ask for access, correction or deletion, withdraw consent or raise a privacy concern, email hello@vrls.ca with “Privacy” in the subject line. We may need to confirm your identity. Some records may need to be kept by law. You may also contact the Office of the Information and Privacy Commissioner of Alberta.'],
]

export default function PrivacyPage() {
  return <Policy title="Privacy policy" summary="This policy explains how Virellis handles information when you visit vrls.ca, download a resource or ask us to contact you." sections={sections} />
}
