import { buildCheeryWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = { title: "Privacy and enquiries | Cheerys World" };

export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="font-mono text-sm uppercase tracking-wide">Cheerys World · 15 December 2026</p>
      <h1 className="my-6 font-serif text-4xl font-bold md:text-6xl">Your studio enquiry</h1>
      <div className="space-y-5 leading-7 text-stone-700">
        <p>Cheery uses the details you choose to share to answer a request, prepare a quote or discuss a course. Please use the forms only if you are 18 or older. Giving permission for a reply does not sign you up for marketing.</p>
        <h2 className="font-serif text-2xl font-bold">Art, apparel and mentoring</h2>
        <p>For commissions and clothing we ask for your contact details, location and project requirements. Please leave out sensitive information, file links and anyone else’s details. Discuss any reference images privately with the studio first and get permission from everyone shown.</p>
        <p>For animation mentoring we ask for the adult’s role, name, WhatsApp number and programme of interest. If the learner is under 18, a parent or legal guardian must make the enquiry with their own details. Please do not send a child’s information, photos or portfolio.</p>
        <h2 className="font-serif text-2xl font-bold">Where your details go</h2>
        <p>Netlify hosts this site and handles connection data such as your IP address and requested page. The form sends enquiries to the studio through Google Apps Script. Confirmed requests go into a main enquiry sheet and a separate venture sheet, with the time, source, reference and permission to reply. We record the version of the reply notice with each new enquiry. Clearing answers on this device resets the form. It cannot withdraw an enquiry you already sent.</p>
        <p>WhatsApp is optional. Opening a chat takes you to WhatsApp, which receives the connection and a general greeting. We leave your form answers out of that link. WhatsApp handles any message you choose to send and your account details under its own terms.</p>
        <p>These services may process data outside your country. How long a record is needed depends on follow-up, any resulting order and applicable recordkeeping duties. An enquiry can leave copies in both sheets and in messages.</p>
        <h2 className="font-serif text-2xl font-bold">Ask Cheery about your data</h2>
        <p>To withdraw permission for further replies, request access, correction or deletion, or raise a concern, use the studio contact below. Share only your reference if available. We may need to verify your request. You can also contact your local data protection authority where applicable.</p>
        <a className="inline-block font-semibold text-stone-950 underline underline-offset-4" href={buildCheeryWhatsAppUrl("Hello Cheery, I have a privacy request.")} rel="noreferrer">Contact Cheery on WhatsApp ↗</a>
      </div>
    </main>
  );
}
