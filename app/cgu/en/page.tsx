"use client";
// app/cgu/en/page.tsx — Terms of Use v2.4 (EN) — [legal-v2] [superviseurs-v1]
// The French version prevails in case of discrepancy.

import Link from "next/link";
import { LegalShell, Section, H3, P, A, List, Box, EditorBox, EDITOR } from "@/components/legal/LegalShell";

const MAIL = <A href={`mailto:${EDITOR.email}`}>{EDITOR.email}</A>;
const CGV = <Link href="/cgv/en" className="text-amber-dark hover:underline">Terms of Sale</Link>;

export default function TermsEnPage() {
  return (
    <LegalShell
      title="Terms of"
      accent="Use."
      meta={
        <>
          Version 2.4 · Published December 3, 2026, updated December 4, 2026 · In force January 5, 2027 ·{" "}
          <Link href="/cgu" className="underline hover:text-amber-400">Version française</Link>
        </>
      }
      footerNote="Last updated: December 4, 2026 · Version 2.4 (in force January 5, 2027) · The French version prevails in case of discrepancy."
    >
      <div className="reveal">
        <P last>
          These Terms of Use (&quot;<strong>Terms</strong>&quot;) govern the use of the <strong>kesselagritech.com</strong>{" "}
          website and the <strong>Kessel</strong> mobile app (together, the &quot;<strong>Service</strong>&quot;), published by
          Kessel Agritech. By using the Service, you (&quot;<strong>User</strong>&quot;) accept these Terms. Document purchases made before
          November 25, 2026 remain governed by the {CGV}.
        </P>
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">What changes in version 2.4</p>
          <p className="text-ink-mid text-sm">
            New section 5 on support by a Kessel Supervisor: each party&apos;s role, fees and app usage charges that may appear
            in the technical specifications, project money, reviews, complaints and use of mission data as evidence in a
            dispute. Section 14 also changes how you are told about future changes: in-app notification and a message shown
            at sign-in on the website, with no email. This version comes into force on January 5, 2027; until then, version
            2.3 of November 27, 2026 applies.
          </p>
        </Box>
      </div>

      <Section title="1. Publisher">
        <EditorBox lang="en" />
      </Section>

      <Section title="2. The Service">
        <H3>2.1 The kesselagritech.com website</H3>
        <P>Open to farm promoters and project holders across Africa, it offers:</P>
        <List
          items={[
            "A free library of business plans, technical sheets and educational guides, readable with a website account.",
            "A free farm project comparator.",
            "Free information pages (crops and livestock, agro-ecological zones, guides, technical itineraries).",
            "A collaborator space to follow, read-only, the farm of a promoter who has given you their code.",
          ]}
        />
        <H3>2.2 The Kessel mobile app</H3>
        <P>Designed for Cameroon and free of charge, it lets you:</P>
        <List
          items={[
            "Create and track farm projects and their tasks.",
            "File field reports with geotagged photos.",
            "Track project finances (expenses, revenues, harvests).",
            "Invite farm technicians to your projects.",
            "Work with Kessel supervisors: messaging and specifications.",
            "Reminders and alerts.",
          ]}
        />
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">Usage rule: &quot;Kessel helps, it does not prescribe&quot;</p>
          <p className="text-ink-mid text-sm">
            The app, the comparator and the library documents provide information, tools and estimates. They do not replace the
            advice of a technician, an agronomist or a financial adviser. Farming and investment decisions remain the sole
            responsibility of the User.
          </p>
        </Box>
      </Section>

      <Section title="3. Access and accounts">
        <H3>3.1 Age</H3>
        <P>Creating an account is reserved for people aged 18 and over.</P>
        <H3>3.2 Two separate accounts</H3>
        <List
          items={[
            "App account: phone number and PIN code.",
            "Website account: email address, password, country and phone number. It gives access to the library and the collaborator space.",
          ]}
        />
        <P>
          You provide accurate information and keep your credentials secret. Any action taken with your credentials is deemed to
          be taken by you.
        </P>
        <H3>3.3 Compatible devices (app)</H3>
        <List
          items={[
            "Android 7.0 or later, or iPhone with iOS 15 or later.",
            "Internet connection to sync; most features work offline.",
            "200 MB of free storage.",
          ]}
        />
      </Section>

      <Section title="4. Free access">
        <P>
          The app, the comparator, the information pages, the collaborator space and, since November 25, 2026, all library
          documents are free. In short:
        </P>
        <List
          items={[
            "Documents are read in full, online, from your website account, updates included. Without an account, only the beginning of each document is visible.",
            "No payment is required to read a document.",
            "Personal or internal business use only: no resale, copying or redistribution.",
            "Custom studies carried out on request are quoted separately.",
            "Support by a Kessel Supervisor is paid: the Supervisor's fees, and any app usage charges they include, are set in the technical specifications you approve (section 5.2).",
          ]}
        />
        <P>
          Documents purchased before November 25, 2026 remain accessible; those purchases remain governed by the {CGV}.
        </P>
        <P last>
          A &quot;Kessel Team&quot; plan for organisations is under study. It is not active. No charge can be made without an
          explicit action on your part.
        </P>
      </Section>

      <Section title="5. Support by a Kessel Supervisor">
        <H3>5.1 Matching</H3>
        <P>
          The app lists a catalogue of Supervisors: independent farm professionals selected by Kessel (application, checks,
          case study, interview, identity document). You choose a Supervisor and send them, free of charge, functional
          specifications (&quot;<strong>CDCF</strong>&quot;) describing your project. They reply within the time shown in the
          app, with technical specifications (&quot;<strong>CDCT</strong>&quot;) or a reasoned refusal.
        </P>
        <P>
          The CDCT you approve forms the mission contract between you and the Supervisor. Kessel is not a party to that
          contract: Kessel provides the app, the matching and the quality monitoring of the catalogue. The Supervisor is not an
          employee, agent or representative of Kessel.
        </P>
        <H3>5.2 Fees and app usage charges</H3>
        <List
          items={[
            "The Supervisor's fees are set in the CDCT and paid directly to the Supervisor, on the CDCT payment schedule. Kessel takes no commission on these fees and holds no money belonging to you.",
            "Where Kessel introduced the Supervisor to you, the CDCT payment terms state the part of the fees that covers use of the app, with the wording: \"of which Kessel app usage charges (account upkeep, hosting and file storage): 2,000 FCFA per month\".",
            "This amount is part of the fees you accept when you approve the CDCT; it is not added to them. You pay it to the Supervisor, who passes it on to Kessel: you make no payment to Kessel.",
            "It is a single amount per month, whatever the number of your projects followed by that Supervisor, for the follow-up period set in the CDCT, at the latest until the month in which your last project followed by that Supervisor is closed in the app.",
            "No other charge may be requested from you in Kessel's name. Please report any such request to us.",
          ]}
        />
        <H3>5.3 Your project money</H3>
        <List
          items={[
            "The Supervisor does not advance or lend you money.",
            "They collect no money other than as provided in the CDCT.",
            "If they handle funds on your behalf, they do so on your written instruction, give you a receipt, upload a supporting document for each expense in the app and return any balance to you.",
          ]}
        />
        <H3>5.4 Follow-up stays in the app</H3>
        <P>
          Any change to the budget, schedule, phases or fees goes through a revision of the CDCT in the app. An agreement made by
          phone or by messaging is recorded there. Reports, photos and expense documents are uploaded to the app. This record is
          what protects you in a disagreement (section 5.6). If a Supervisor suggests continuing outside the app, please report
          it to us.
        </P>
        <H3>5.5 Reviews and rating</H3>
        <P>
          At the end of a mission, you may rate the Supervisor out of 5 and leave a sincere review based on your experience. The
          displayed rating combines promoters&apos; reviews and an editorial rating given by Kessel after selection, which counts
          as five reviews. Kessel may remove a review that is abusive, unrelated to the mission or fraudulent.
        </P>
        <H3>5.6 Mission data used as evidence</H3>
        <P>
          CDCFs, CDCTs and their revisions, reports, photos, documents, messages and app logs are time-stamped and kept by Kessel.
          In a dispute between you and your Supervisor:
        </P>
        <List
          items={[
            "Kessel gives each party to the mission, on written request, a copy of that mission's data, with a certificate of its date and origin.",
            "Kessel discloses it to judicial authorities and judicial police officers on a lawful request.",
            "Kessel discloses neither the data of other missions nor that of third parties, unless required by law.",
            "Once informed of the dispute, Kessel keeps this data until the end of the proceedings, even beyond the usual retention periods.",
          ]}
        />
        <P>These rules apply whether the breach is the Supervisor&apos;s or the promoter&apos;s.</P>
        <H3>5.7 Responsibilities</H3>
        <P>
          The Supervisor alone is responsible for their advice, their reports, the performance of their mission, their honesty
          towards you and the work of the junior Supervisors assisting them. In case of breach, you may bring the civil or
          criminal action provided by law against them. Kessel is not a party to such proceedings: it represents no one in them
          and does not guarantee their outcome; its role is limited to section 5.6. Kessel does not guarantee project results and
          is liable for its own faults under section 10.
        </P>
        <H3>5.8 Complaints</H3>
        <P>
          Write to {MAIL} or on WhatsApp at {EDITOR.phone}, stating the project and the facts. Kessel reviews the complaint,
          obtains the Supervisor&apos;s response and may take action against them: warning, suspension, removal from the
          catalogue. A complaint to Kessel does not replace legal action and does not suspend time limits for bringing it.
        </P>
        <H3>5.9 Junior Supervisors</H3>
        <P>
          A Supervisor may be assisted by a junior Supervisor, whom only Kessel introduces to them. The junior does not accept
          CDCFs, does not issue CDCTs and collects no money from you. The Supervisor in charge of the mission answers for them.
        </P>
        <H3>5.10 Supervisors and Kessel</H3>
        <P last>
          Supervisors are bound to Kessel by a{" "}
          <Link href="/superviseurs/contrat" className="text-amber-dark hover:underline">framework collaboration agreement</Link>{" "}
          (reference KSSL-REC-03, in French), which prevails over these Terms in their relations with Kessel. These Terms apply
          to them for everything else.
        </P>
      </Section>

      <Section title="6. Your commitments">
        <P>You agree not to:</P>
        <List
          variant="cross"
          items={[
            "Break the law, in particular Law No. 2010/012 of December 21, 2010 on cybersecurity and cybercrime.",
            "Use the Service fraudulently or against public decency.",
            "Bypass security measures, decompile the code or overload the servers.",
            "Impersonate another user or share your accounts.",
            "Copy, resell or distribute library documents.",
            "Harass or make discriminatory remarks towards a technician, a supervisor or a promoter.",
            "Disclose data of a farm viewed in the collaborator space without the promoter's consent.",
            "Enter farm or financial information you know to be false.",
            "Ask a Supervisor you met through Kessel to continue outside the app a mission started in the app.",
          ]}
        />
      </Section>

      <Section title="7. Your content">
        <P last>
          You remain the owner of what you publish (photos, reports, project data). You grant us a non-exclusive, worldwide,
          royalty-free licence to store, reproduce and display this content, only as needed to run the Service. You warrant that
          you hold the rights to this content.
        </P>
      </Section>

      <Section title="8. Intellectual property">
        <P last>
          The Kessel brand, its logo (the hexagon and the &quot;K&quot;), the website, the app, their code, texts and library
          documents are the exclusive property of Kessel Agritech. Any unauthorised reproduction or use is prohibited and may lead
          to legal action.
        </P>
      </Section>

      <Section title="9. Availability">
        <P last>
          We aim for continuous availability but cannot guarantee it. The Service may be interrupted for maintenance, updates or
          force majeure.
        </P>
      </Section>

      <Section title="10. Limitation of liability">
        <P>The Service is provided &quot;as is&quot;. We do not guarantee:</P>
        <List
          items={[
            "The absolute accuracy of information (market prices, estimates, projections, reminders).",
            "The total absence of errors or interruptions.",
            "Fitness of the Service for a use other than the one described.",
          ]}
        />
        <P last>
          Our liability is limited to the sums you paid us in the last 12 months. We are not liable for indirect damage (crop
          loss, loss of earnings, loss of data), except gross negligence or mandatory legal provision to the contrary.
        </P>
      </Section>

      <Section title="11. Personal data">
        <P last>
          Your data is processed under our{" "}
          <Link href="/confidentialite/en" className="text-amber-dark hover:underline">Privacy Policy</Link>, which forms part of these
          Terms.
        </P>
      </Section>

      <Section title="12. Account deletion">
        <H3>12.1 App account</H3>
        <List
          items={[
            "You can delete it at any time from the app (Settings → Delete my account) or by writing to " + EDITOR.email + ".",
            "Your account and projects are erased upon request; photos and backup copies within 30 days at most.",
            "Data you entered in other users' projects remains there, without your name.",
          ]}
        />
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">Inactivity: deletion after 6 months</p>
          <p className="text-ink-mid text-sm">
            An app account with no sign-in for 6 consecutive months is permanently deleted, together with its projects. A single
            sign-in resets the counter. This rule applies from November 12, 2026.
          </p>
        </Box>
        <H3>12.2 Website account (library)</H3>
        <P last>
          It is <strong>never deleted for inactivity</strong>. You can request its deletion at {MAIL}. Records of purchases made
          before November 25, 2026 are kept for 10 years, as required by accounting law.
        </P>
      </Section>

      <Section title="13. Suspension by Kessel">
        <P last>
          We may suspend or close an account in case of serious breach of these Terms or the Terms of Sale, fraud or threat to
          the security of the Service. Except in emergencies, we notify you beforehand.
        </P>
      </Section>

      <Section title="14. Changes to these Terms">
        <P last>
          Any significant change is announced at least 30 days in advance: by in-app notification for app accounts, by a
          message shown at your next sign-in for website accounts, and on this page. No email is sent for these
          announcements.
        </P>
      </Section>

      <Section title="15. Governing law and disputes">
        <P last>
          These Terms are governed by Cameroonian law. In case of dispute, an amicable solution is sought first. Failing that,
          the competent courts of Douala have jurisdiction, unless a mandatory rule provides otherwise.
        </P>
      </Section>

      <Section title="16. Contact">
        <Box>
          <p className="text-ink-mid">Email: {MAIL}</p>
          <p className="text-ink-mid">
            WhatsApp: <A href={EDITOR.wa}>{EDITOR.phone}</A>
          </p>
        </Box>
      </Section>
    </LegalShell>
  );
}
