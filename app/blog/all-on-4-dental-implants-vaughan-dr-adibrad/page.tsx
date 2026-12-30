import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import {
  ArticleHeader,
  TableOfContents,
  ArticleCTA,
  AuthorBox,
  RelatedArticles,
  EducationalNote,
  ArticleSchema,
} from "../../components/ArticleUI";
import ArticleFAQ, { type FAQ } from "../../components/ArticleFAQ";

const SLUG = "all-on-4-dental-implants-vaughan-dr-adibrad";
const TITLE =
  "All-on-4 Dental Implants in Vaughan: Meet Dr. Mehdi Adibrad, Experienced Implant Dentist";
const SEO_TITLE = "All-on-4 Dental Implants in Vaughan | Dr. Mehdi Adibrad";
const DESCRIPTION =
  "Meet Dr. Mehdi Adibrad, an experienced implant dentist in Vaughan offering All-on-4 and dental implants for patients across the GTA.";
const CATEGORY = "Dental Implants";
const DATE = "December 30, 2026";
const LAST_REVIEWED = "December 30, 2026";
const READ_TIME = "7 min read";
const IMAGE = "/images/dr-adibrad-portrait.jpg";
const IMAGE_ALT =
  "Dr. Mehdi Adibrad, implant dentist at Dentin Family Dentistry in Vaughan";

export const metadata = {
  title: { absolute: SEO_TITLE },
  description: DESCRIPTION,
  keywords: [
    "All-on-4 dental implants Vaughan",
    "implant surgeon Vaughan",
    "dental implants GTA",
    "implant dentist Vaughan",
    "full-arch dental implants",
    "All-on-4 implants Toronto",
  ],
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    type: "article",
    url: `/blog/${SLUG}`,
    title: SEO_TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const faqs: FAQ[] = [
  {
    question: "Is All-on-4 painful?",
    answer:
      "Implant surgery is done with local anaesthetic to numb the area. Some swelling or discomfort is normal for a few days afterward and can usually be managed with your dentist's advice.",
  },
  {
    question: "Can I get teeth on the same day as implant surgery?",
    answer:
      "Many patients receive a temporary fixed set of teeth on the day of surgery. The final arch is placed after the implants have healed. Whether same-day teeth are right for you depends on your case.",
  },
  {
    question: "Do I have enough bone for All-on-4 implants?",
    answer:
      "All-on-4 is designed to make good use of the bone you have, and bone grafting can rebuild bone where needed. A consultation and 3D scan will show what is possible for you.",
  },
  {
    question: "How long do All-on-4 implants last?",
    answer:
      "With good daily cleaning and regular dental visits, dental implants can last for many years. Results vary and depend on factors such as gum health, smoking, and bite forces.",
  },
  {
    question: "Am I too old for dental implants?",
    answer:
      "Age itself is rarely a barrier. Your overall health, gums, and bone matter more, and an examination will show if implants are suitable.",
  },
  {
    question: "Does insurance cover All-on-4 implants?",
    answer:
      "Coverage depends on your plan. Dentin Family Dentistry accepts the CDCP and works with major insurance providers. Please contact the clinic to check your coverage before booking.",
  },
];

const tocItems = [
  { id: "who-is-dr-adibrad", label: "Who is Dr. Mehdi Adibrad?" },
  { id: "what-are-all-on-4", label: "What are All-on-4 implants?" },
  { id: "who-is-a-candidate", label: "Who is a good candidate?" },
  { id: "the-process", label: "The All-on-4 process" },
  { id: "vs-dentures", label: "All-on-4 vs traditional dentures" },
  { id: "single-and-multiple", label: "Single and multiple implants" },
  { id: "aftercare", label: "Caring for your implants" },
  { id: "visiting", label: "Visiting the Vaughan clinic" },
  { id: "faq", label: "FAQs" },
  { id: "book", label: "Book a consultation" },
];

export default function AllOn4DrAdibradPage() {
  return (
    <>
      <ArticleSchema
        slug={SLUG}
        headline={TITLE}
        description={DESCRIPTION}
        image={IMAGE}
        datePublished="2026-12-30"
        dateModified="2026-12-30"
        breadcrumbTitle="All-on-4 Implants & Dr. Adibrad"
        faqs={faqs}
      />

      <ArticleHeader
        title={TITLE}
        breadcrumbTitle="All-on-4 Implants & Dr. Adibrad"
        category={CATEGORY}
        date={DATE}
        readTime={READ_TIME}
      />

      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden mb-8 shadow-sm bg-[#e8e8f0]">
            <Image
              src={IMAGE}
              alt={IMAGE_ALT}
              fill
              sizes="(max-width: 768px) 90vw, 384px"
              className="object-cover object-top"
              priority
            />
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-[#555574] text-lg leading-relaxed mb-6">
              Losing most or all of your teeth can affect how you eat, speak, and smile. If you want a
              stable, fixed way to replace a full arch of teeth, All-on-4 dental implants may be worth
              learning about. At Dentin Family Dentistry in Vaughan, Dr. Mehdi Adibrad provides dental
              implant care, including All-on-4 full-arch implants, for patients from Vaughan and across
              the Greater Toronto Area (GTA).
            </p>
            <p className="text-[#555574] leading-relaxed mb-6">
              Here we explain who Dr. Adibrad is, what All-on-4 implants are, who may be a candidate,
              and what the process looks like.
            </p>

            <aside role="note" className="not-prose border-l-4 border-[#0D9488] bg-[#F0FBF9] rounded-r-2xl p-5 mb-10">
              <div className="flex items-start gap-2.5">
                <Info size={20} className="text-[#0D9488] shrink-0 mt-0.5" />
                <p className="text-sm text-[#0f5f58] leading-relaxed m-0">
                  <strong>Important:</strong> This article provides general educational information and
                  does not replace an examination, diagnosis, or personalized treatment plan from a
                  qualified dental professional. Suitability for All-on-4 depends on your oral health,
                  bone, medical history, and a clinical assessment.
                </p>
              </div>
            </aside>

            <TableOfContents items={tocItems} />

            <h2 id="who-is-dr-adibrad" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              Who Is Dr. Mehdi Adibrad?
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              Dr. Mehdi Adibrad, DDS, MSc, is the head dentist and an implant dentist at Dentin Family
              Dentistry. He is an Ontario-licensed general dentist and an active member of the Royal
              College of Dental Surgeons of Ontario (RCDSO). He has more than 17 years of experience in
              dentistry.
            </p>
            <p className="text-[#555574] leading-relaxed mb-4">
              Dr. Adibrad completed his dental education at Shahid Beheshti University and earned a
              Master&apos;s degree (MSc) in Periodontics and Implantology in Iran, where he trained and
              was previously licensed as a periodontist and implant specialist. Periodontics focuses on
              the gums and bone that support teeth, so this background is closely connected to implant
              care.
            </p>
            <p className="text-[#555574] leading-relaxed mb-4">
              At the Vaughan clinic, he provides dental implants, periodontal care, bone grafting, and
              general dentistry. He has also contributed to more than 10 peer-reviewed publications.
              Outside the clinic, he is the Founder and Head Instructor of ConfiDentist, where he
              mentors internationally trained dentists working toward Canadian dental licensure.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              As Dr. Adibrad puts it: &ldquo;Precision, experience, and careful planning make all the
              difference.&rdquo;
            </p>

            <h2 id="what-are-all-on-4" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              What Are All-on-4 Dental Implants?
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              All-on-4 is a treatment that replaces a full arch of missing teeth using four dental
              implants. A dental implant is a small post, usually made of titanium, that is placed in
              the jawbone. Over time, the bone grows around it and holds it firmly. This is called
              osseointegration.
            </p>
            <p className="text-[#555574] leading-relaxed mb-4">
              With All-on-4, four implants are placed in carefully planned positions in the upper or
              lower jaw to support a full arch of fixed replacement teeth, sometimes called a full-arch
              bridge. The back implants are often placed at an angle, which can make good use of the
              bone a patient already has. In many cases, extensive bone grafting may not be needed,
              although every case is different.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              &ldquo;Full-mouth implants&rdquo; is a broader term that can include All-on-4, bridges
              supported by more than four implants, or implant-supported dentures. Dr. Adibrad can
              explain which option fits your bone, health, and goals.
            </p>

            <h2 id="who-is-a-candidate" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              Who Is a Good Candidate for All-on-4 Implants?
            </h2>
            <p className="text-[#555574] leading-relaxed mb-3">All-on-4 implants may be an option for people who:</p>
            <ul className="list-disc pl-6 text-[#555574] leading-relaxed mb-4 space-y-1">
              <li>Are missing most or all of the teeth in the upper jaw, lower jaw, or both</li>
              <li>Have several teeth that are failing and may need to be removed</li>
              <li>Wear full dentures and find them loose, uncomfortable, or hard to eat with</li>
              <li>Want a fixed option that stays in place rather than a removable denture</li>
            </ul>
            <p className="text-[#555574] leading-relaxed mb-4">
              Age alone is rarely a barrier. What matters more is your overall health, your gums, and
              the amount and quality of bone in your jaw. Some health conditions, certain medications,
              smoking, and untreated gum disease can affect healing. If there is not enough bone, bone
              grafting may be an option.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              The only way to know if All-on-4 is right for you is a personal examination, where Dr.
              Adibrad reviews your history and uses imaging to check your bone.
            </p>

            <h2 id="the-process" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              The All-on-4 Process: Step by Step
            </h2>
            <p className="text-[#555574] leading-relaxed mb-6">
              The All-on-4 process usually follows these steps.
            </p>

            <h3 className="text-xl font-bold text-[#002C29] mb-3">1. Consultation and 3D Imaging</h3>
            <p className="text-[#555574] leading-relaxed mb-6">
              Dr. Adibrad will examine your teeth, gums, and jaw, talk with you about your goals, and
              plan the case using imaging, including 3D scans. You will have time to ask about options,
              timeline, and costs.
            </p>

            <h3 className="text-xl font-bold text-[#002C29] mb-3">2. Implant Placement</h3>
            <p className="text-[#555574] leading-relaxed mb-6">
              The implants are placed in the jaw. In many cases, a temporary fixed arch of teeth is
              attached on the same day, so you do not have to leave without teeth. Whether same-day
              teeth are suitable depends on your case.
            </p>

            <h3 className="text-xl font-bold text-[#002C29] mb-3">3. Healing and Integration</h3>
            <p className="text-[#555574] leading-relaxed mb-6">
              Over the next several months, the implants fuse with the bone. During this time, you will
              eat soft foods at first and attend follow-up visits.
            </p>

            <h3 className="text-xl font-bold text-[#002C29] mb-3">4. Final Restoration</h3>
            <p className="text-[#555574] leading-relaxed mb-8">
              Once the implants have healed, your custom final arch is made and fitted. It is designed
              for long-term function and a natural look.
            </p>

            <h2 id="vs-dentures" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              All-on-4 Implants vs. Traditional Dentures
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              Traditional full dentures rest on the gums and are held by suction or adhesive. They are
              a good choice for many people, but some wearers find that they slip, rub, or make certain
              foods hard to chew.
            </p>
            <p className="text-[#555574] leading-relaxed mb-3">
              All-on-4 implants are different in a few important ways:
            </p>
            <ul className="list-disc pl-6 text-[#555574] leading-relaxed mb-4 space-y-1.5">
              <li>
                <strong>Stability:</strong> The replacement teeth are fixed to implants in the jaw, so
                they do not rely on adhesives.
              </li>
              <li>
                <strong>Chewing and speaking:</strong> A stable bite can make it easier to eat a wider
                range of foods and to speak naturally.
              </li>
              <li>
                <strong>Bone support:</strong> After teeth are lost, the jawbone can slowly shrink.
                Implants stimulate the bone, which helps preserve it.
              </li>
              <li>
                <strong>Daily care:</strong> Fixed All-on-4 teeth are cleaned in place, much like
                natural teeth, instead of being removed at night.
              </li>
            </ul>
            <p className="text-[#555574] leading-relaxed mb-4">
              Implant-supported dentures are another option: removable dentures that snap onto
              implants, often as few as two per arch. Dr. Adibrad can help you compare fixed and
              removable options.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              You can learn more about{" "}
              <Link
                href="/services/dental-implants/full-mouth"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                full-mouth dental implants and All-on-4 in Vaughan
              </Link>{" "}
              and{" "}
              <Link
                href="/services/dental-implants/implant-supported-dentures"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                implant-supported dentures
              </Link>
              .
            </p>

            <h2 id="single-and-multiple" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              Single and Multiple Dental Implants
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              Not everyone needs a full-arch solution. If you are missing one tooth, a{" "}
              <Link
                href="/services/dental-implants/single-tooth"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                single-tooth dental implant
              </Link>{" "}
              with a crown can replace it. If several teeth in a row are missing, a few implants can
              support an implant bridge.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              Dr. Adibrad provides a range of{" "}
              <Link
                href="/services/dental-implants"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                dental implant treatments
              </Link>
              , from single implants to full-arch options, as well as bone grafting to rebuild bone
              where it has been lost.
            </p>

            <h2 id="aftercare" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              Aftercare: Caring for Your Implants
            </h2>
            <p className="text-[#555574] leading-relaxed mb-3">
              Good daily care and regular check-ups help keep implants healthy for the long term.
            </p>
            <ul className="list-disc pl-6 text-[#555574] leading-relaxed mb-4 space-y-1">
              <li>Follow the instructions you are given after surgery.</li>
              <li>
                Brush gently and clean around and under the implant bridge every day, using tools your
                dental team recommends, such as interdental brushes or a water flosser.
              </li>
              <li>Attend regular maintenance and hygiene visits.</li>
              <li>Avoid smoking, which can raise the risk of implant problems.</li>
              <li>If you grind your teeth, ask whether a night guard is recommended.</li>
              <li>
                Call the clinic if you notice pain, swelling, bleeding, or a loose feeling in your
                implant teeth.
              </li>
            </ul>
            <p className="text-[#555574] leading-relaxed mb-8">
              For more detail, read our{" "}
              <Link
                href="/blog/dental-implant-post-operative-instructions"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                dental implant post-operative instructions
              </Link>
              .
            </p>

            <h2 id="visiting" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4">
              Visiting Dentin Family Dentistry in Vaughan
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              Dentin Family Dentistry is located at 3300 Steeles Ave W, Unit #6, Vaughan, ON L4K 2Y4.
              The clinic is open Monday to Saturday from 9:00 AM to 9:00 PM, and accepts the Canadian
              Dental Care Plan (CDCP) and major dental insurance providers.
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              If cost is on your mind, our{" "}
              <Link
                href="/services/dental-implants/cost"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                dental implant cost guide
              </Link>{" "}
              explains the factors that affect pricing. A consultation gives you a plan and estimate
              for your own situation.
            </p>

            <h2 id="faq" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-5">
              Frequently Asked Questions
            </h2>
            <ArticleFAQ faqs={faqs} />

            <h2 id="book" className="scroll-mt-24 text-2xl font-bold text-[#002C29] mb-4 mt-10">
              Book an All-on-4 Consultation in Vaughan
            </h2>
            <p className="text-[#555574] leading-relaxed mb-4">
              If you are missing teeth or tired of loose dentures, a consultation is a good first step.
              Dr. Mehdi Adibrad will listen to your concerns, examine your mouth, and explain whether
              All-on-4 dental implants are right for you.
            </p>
            <p className="text-[#555574] leading-relaxed mb-4">
              <strong>Dentin Family Dentistry</strong>
              <br />
              3300 Steeles Ave W, Unit #6, Vaughan, ON L4K 2Y4
              <br />
              Phone: (437) 900-2200
              <br />
              Monday – Saturday: 9:00 AM – 9:00 PM | Sunday: Closed
            </p>
            <p className="text-[#555574] leading-relaxed mb-8">
              <Link href="/appointment" className="text-[#0D9488] font-semibold hover:underline">
                Book an appointment
              </Link>{" "}
              or call (437) 900-2200 to schedule your implant consultation today.
            </p>

            <ArticleCTA
              heading="Book an All-on-4 Consultation in Vaughan"
              body="If you are missing teeth or tired of loose dentures, book a consultation with Dr. Mehdi Adibrad to find out whether All-on-4 dental implants are right for you."
            />

            <p className="not-prose text-xs text-gray-400 mt-8">
              Written by{" "}
              <Link href="/about" className="text-[#0D9488] font-semibold hover:underline">
                Dr. Mehdi Adibrad
              </Link>
              . Last reviewed: {LAST_REVIEWED}.
            </p>

            <AuthorBox />
            <EducationalNote />

            <p className="not-prose text-xs text-gray-400 leading-relaxed mt-4">
              General information only; not a substitute for a clinical consultation. Suitability for
              All-on-4 is determined after an examination by a dentist.
            </p>
          </div>
        </div>
      </section>

      <RelatedArticles
        items={[
          {
            href: "/blog/dental-implant-procedure-step-by-step",
            category: "Dental Implants",
            readTime: "12 min read",
            title: "Dental Implant Procedure Step by Step",
            excerpt:
              "Every stage of the implant process — from consultation and surgery to osseointegration and your final crown.",
          },
          {
            href: "/blog/why-dental-implants-are-better",
            category: "Dental Implants",
            readTime: "11 min read",
            title: "Are Dental Implants Better Than Bridges or Dentures?",
            excerpt:
              "How implants compare with dentures and bridges on stability, bone health, longevity, and cost.",
          },
        ]}
      />
    </>
  );
}
