import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';

const NannyServicesforBabyinDhaka = () => {
       const keyFactors = [
    {
      title: 'Experience',
      description: 'Has the nanny cared for babies of a similar age before?',
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Safety',
      description: 'Can she follow proper feeding, hygiene and sleeping practices?',
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Patience',
      description: "Can she respond calmly to a baby's needs?",
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: 'Reliability',
      description: 'Can she maintain the agreed working hours and daily routine?',
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const ageCareNeeds = [
    {
      ageGroup: 'Newborn (0–3 months)',
      needs: 'Feeding, hygiene and safe sleeping',
    },
    {
      ageGroup: 'Older infant (4–12 months)',
      needs: 'Feeding, mobility and close supervision',
    },
    {
      ageGroup: 'Toddler (1–3 years)',
      needs: 'Active supervision, play and daily routines',
    },
  ];

  const questionCategories = [
    {
      title: 'Questions About Previous Childcare Experience',
      intro:
        'Ask about their experience with newborns and infants, particularly the age group of your baby.',
      questions: [
        'Have you cared for newborns or infants before? What were your daily responsibilities?',
        'Can you provide references from previous families? How would you respond if a baby cried continuously?',
      ],
    },
    {
      title: 'Questions About Daily Childcare Responsibilities',
      intro:
        'Discuss everyday duties to make sure both sides understand their responsibilities.',
      questions: [
        'Can you follow specific feeding, sleeping and hygiene instructions?',
        'Are you comfortable with bathing, diaper changes and playtime? Are you expecting additional household duties?',
      ],
    },
    {
      title: 'Questions About Working Hours and Availability',
      intro:
        'Agree on working arrangements before hiring, especially if you have fixed office hours.',
      questions: [
        'What working hours and weekly holidays can you commit to?',
        'Are you available for overtime? What happens if you cannot attend work?',
      ],
    },
    {
      title: 'Questions About Emergency Situations',
      intro:
        'A nanny should know when a situation requires immediate attention and when to contact parents or medical professionals.',
      questions: [
        'What would you do if a baby developed a fever or experienced difficulty breathing?',
        'Have you received first-aid training? When would you contact emergency medical services?',
      ],
    },
  ];

  const interviewChecklist = [
    'Previous childcare experience verified',
    'References and identity documents checked',
    'Daily responsibilities discussed',
    'Working hours and holidays agreed',
    'First-aid knowledge discussed',
    'Emergency contact procedures explained',
  ];
   
   const hcahRates = [
    {
      arrangement: '12-hour service',
      dailyRate: '৳1,000',
      monthlyRate: '৳30,000',
    },
    {
      arrangement: '24-hour service',
      dailyRate: '৳1,200',
      monthlyRate: '৳36,000',
    },
  ];

  const CHILD_CARE_ACTIVITIES = [
  'Feeding, bathing and diaper changing.',
  'Sleep routines, hygiene, playtime and child supervision.',
];

const CONTACT_PHONES = [
  { label: '01619-848555', tel: '+8801619848555' },
  { label: '01779-848555', tel: '+8801779848555' },
];


const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=House+11,+Road+108,+Gulshan-2,+Dhaka-1212,+Bangladesh';

 
 const pageTitle =
    'Nanny Services for Baby in Dhaka: What Parents Should Know Before Hiring';
  const pageDescription =
    'Looking for organised baby care and nanny services at home in Dhaka? Explore Healthcare at Home Bangladesh (HCAH) for newborn, infant, toddler childcare, and home nursing support.';
  const canonicalUrl =
    'https://hcah.mrg.com.bd/nanny-services-for-baby-in-dhaka';
  const featuredImage =
    'https://hcah.mrg.com.bd/static/media/baby-grooming.687b100514b0b5268445.jpg';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: pageTitle,
    description: pageDescription,
    image: featuredImage,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'Healthcare at Home Bangladesh',
      url: 'https://hcah.mrg.com.bd/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Healthcare at Home Bangladesh',
      url: 'https://hcah.mrg.com.bd/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://hcah.mrg.com.bd/logo.png',
      },
    },
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
  };
 const FAQ_ITEMS = [
  {
    question: 'Can parents hire a nanny specifically for newborn care?',
    answer:
      "Yes. Parents can hire a nanny specifically for newborn care. However, they should check whether the candidate has previous newborn-care experience and understands feeding instructions, hygiene and safe sleeping practices. Discuss the baby's daily routine and expectations before confirming the arrangement.",
  },
  {
    question:
      'How long should parents supervise a nanny before leaving their baby in her care?',
    answer:
      'There is no fixed timeframe for every family. Start with supervised introductions while you observe how the nanny interacts with your baby. Arrange a mutually agreed trial period and gradually assess whether the nanny can follow instructions and manage daily childcare responsibilities.',
  },
  {
    question: 'Should a nanny be allowed to take a baby outside the home?',
    answer:
      'A nanny should only take a baby outside with parental permission. Parents should agree on the destination, transport arrangements, timing and expected duration. For younger babies, consider weather conditions, travel safety and whether the outing is necessary.',
  },
  {
    question:
      'What should parents do if a nanny does not follow childcare instructions?',
    answer:
      "First, discuss the concern calmly and explain which instructions were not followed. Clarify expectations and provide written guidance if necessary. If the behaviour puts the baby's safety at risk or continues despite discussion, reconsider the childcare arrangement.",
  },
  {
    question:
      'Can parents change the agreed responsibilities after hiring a nanny?',
    answer:
      "Yes. Parents can discuss changes when their baby's needs or family schedule changes. However, both parties should agree before introducing additional duties or changing working hours. Any changes to responsibilities, payment, holidays or overtime should be clearly documented to avoid misunderstandings.",
  },
];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

 

     return (
          <div>
            <Helmet>
      {/* Standard Search Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta
        name="keywords"
        content="nanny services for baby in dhaka, baby care service Dhaka, home nanny Dhaka, newborn care nanny Dhaka, part time nanny Dhaka, full time nanny Dhaka, overnight baby care Dhaka, infant caregiver Dhaka, Healthcare at Home Bangladesh"
      />

      {/* Canonical Link */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="article" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={featuredImage} />
      <meta property="og:site_name" content="Health Care at Home Bangladesh" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={featuredImage} />

      {/* Structured Data Scripts */}
      <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>

            <div className="max-w-3xl mx-auto px-4 py-8 font-sans text-slate-900 leading-relaxed">
              <h1 className="text-3xl text-center sm:text-4xl font-bold tracking-tight mb-6">
Nanny Services for Baby in Dhaka: What Parents Should Know Before Hiring       </h1>
            </div>
               <section className="bg-white py-10 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      <div className="max-w-4xl mx-auto">
        {/* Lead Paragraph */}
        <p className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-8">
          Choosing suitable nanny services for a baby in Dhaka is an important decision for parents,
          especially when balancing office hours, daily travel and family responsibilities. A
          reliable nanny can help with everyday childcare, but finding the right person takes more
          than checking availability.
        </p>

        {/* Core Considerations Grid */}
        <div className="mb-8">
          <h2 className="text-base font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Before hiring, parents should consider:
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {keyFactors.map((factor) => (
              <div
                key={factor.title}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-teal-200 hover:bg-teal-50/30 transition-colors"
              >
                <div className="flex-shrink-0 p-2 rounded-lg bg-teal-100/70 mt-0.5">
                  {factor.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{factor.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {factor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ILO Statistic Highlight Callout */}
        <blockquote className="my-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50/60 border-l-4 border-teal-600">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-3xl sm:text-4xl font-extrabold text-teal-700 tracking-tight">
              54%
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              The <strong className="font-semibold text-slate-900">International Labour Organization (ILO)</strong> reports that{' '}
              <strong className="font-semibold text-teal-800">54% of working parents surveyed</strong> considered the lack of accessible, affordable and quality childcare a major barrier to women&apos;s workforce participation.
            </p>
          </div>
        </blockquote>

        {/* Guide Transition Line */}
        <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed pt-2">
          This guide explains what parents should know before hiring a nanny and how to make a suitable choice.
        </p>
      </div>
    </section> 

    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      <div className="max-w-4xl mx-auto">
        {/* Main Section Heading (H2) */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-5">
          What Should Parents Know Before Choosing Nanny Services for a Baby in Dhaka?
        </h2>

        {/* Intro Paragraphs */}
        <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-10">
          <p>
            Before looking for nanny services for a baby in Dhaka, parents should first understand
            what kind of care their child needs. Every baby has different feeding habits, sleeping
            patterns and supervision requirements.
          </p>
          <p>
            The right arrangement also depends on parents&apos; working hours and how much support
            they need at home.
          </p>
        </div>

        {/* Subsection 1: Identify Your Baby's Childcare Needs */}
        <div className="mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            Identify Your Baby&apos;s Childcare Needs
          </h3>
          <p className="text-base text-slate-700 leading-relaxed mb-4">
            Start by considering your baby&apos;s age and daily routine. A newborn needs more
            frequent feeding and close attention, while an older child may need more active
            supervision.
          </p>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 sm:p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 mb-4">
              Parents should consider:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200/70 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                  <h4 className="font-bold text-slate-900">Daily routine</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Feeding times, sleeping habits, diaper changes and playtime.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/70 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                  <h4 className="font-bold text-slate-900">Working hours</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Whether daytime, evening or overnight assistance is needed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Subsection 2: Decide Which Childcare Responsibilities Are Required */}
        <div className="mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            Decide Which Childcare Responsibilities Are Required
          </h3>
          <div className="space-y-4 text-base text-slate-700 leading-relaxed">
            <p>
              Clearly explain what you expect the nanny to do before hiring. Everyday childcare may
              include feeding assistance, bathing, changing diapers, maintaining hygiene and
              supervising playtime.
            </p>
            <div className="p-4 sm:p-5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-slate-800 text-sm sm:text-base">
              Cooking, laundry and general household cleaning are separate responsibilities. Discuss
              these expectations in advance to avoid misunderstandings.
            </div>
          </div>
        </div>

        {/* Subsection 3: Understand the Type of Care Your Baby Needs */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            Understand the Type of Care Your Baby Needs
          </h3>
          <p className="text-base text-slate-700 leading-relaxed mb-6">
            Childcare requirements change as babies grow. Parents should understand these
            differences when choosing a nanny.
          </p>

          {/* Responsive Age Group Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs mb-6">
            <table className="min-w-full divide-y divide-slate-200 text-left">
              <thead className="bg-teal-700 text-white">
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 px-5 text-sm font-semibold tracking-wide uppercase"
                  >
                    Age group
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-5 text-sm font-semibold tracking-wide uppercase"
                  >
                    Main childcare needs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {ageCareNeeds.map((row) => (
                  <tr
                    key={row.ageGroup}
                    className="odd:bg-white even:bg-slate-50/70 hover:bg-teal-50/40 transition-colors"
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap">
                      {row.ageGroup}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base text-slate-700">
                      {row.needs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Medical Disclaimer Note */}
          <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-slate-50 border-l-4 border-teal-600 text-slate-700">
            <svg
              className="w-6 h-6 text-teal-600 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-sm sm:text-base leading-relaxed">
              A nanny should be able to manage everyday childcare appropriate to the child&apos;s
              age. However, if a baby needs medical attention or specialised care, parents should
              seek support from a qualified healthcare professional rather than relying on a
              nanny&apos;s general childcare experience.
            </p>
          </div>
        </div>
      </div>
    </section>

    
<section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      <div className="max-w-4xl mx-auto">
        {/* Main Section Heading (H2) */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-5">
          What Questions Should Parents Ask Before Hiring a Nanny?
        </h2>

        {/* Intro Paragraphs */}
        <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-10">
          <p>
            An interview helps parents understand a candidate&apos;s childcare experience, daily
            working habits and ability to follow instructions. Rather than focusing only on
            previous employment, ask questions about real situations they may face while caring for
            your baby.
          </p>
          <p>
            Prepare questions in advance and compare candidates&apos; answers before making a
            decision.
          </p>
        </div>

        {/* Question Categories */}
        <div className="space-y-8 mb-12">
          {questionCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 sm:p-7 rounded-2xl bg-slate-50/80 border border-slate-200/80"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2.5">
                {category.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed mb-4">{category.intro}</p>

              <ul className="space-y-3">
                {category.questions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/70 shadow-2xs text-slate-800 text-sm sm:text-base font-medium"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 text-teal-700 font-bold text-xs flex items-center justify-center mt-0.5">
                      Q
                    </span>
                    <span className="leading-relaxed">{question}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Practical Nanny Interview Checklist */}
        <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-white border-2 border-teal-600/20 shadow-2xs">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Practical Nanny Interview Checklist
          </h3>
          <p className="text-base text-slate-700 mb-6">
            Use this checklist during interviews to keep track of important details.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {interviewChecklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded border-2 border-teal-600 bg-white flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-teal-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm sm:text-base font-medium text-slate-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why Training Matters & Practical Tip Callouts */}
        <div className="space-y-4">
          {/* Why Training Matters Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/70 border-l-4 border-amber-500 text-slate-800">
            <p className="text-sm sm:text-base leading-relaxed">
              <strong className="font-bold text-amber-950">Why training matters:</strong> A 2021
              World Bank study of childcare centres in Bangladesh found that around two-thirds of
              caregivers had not received childcare training before joining their current roles.
              This makes it important to ask about practical training rather than assuming
              experience means formal preparation.
            </p>
          </div>

          {/* Practical Tip Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-teal-50/80 border-l-4 border-teal-600 text-slate-800">
            <p className="text-sm sm:text-base leading-relaxed">
              <strong className="font-bold text-teal-900">Practical tip:</strong> Record each
              candidate&apos;s answers and compare them after the interviews. This will help you
              choose someone whose experience, availability and approach match your baby&apos;s
              needs.
            </p>
          </div>
        </div>
      </div>
    </section>
 <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      <div className="max-w-4xl mx-auto">
        {/* Main Section Heading (H2) */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-5">
          What Should Parents Know About Nanny Working Hours and Costs in Dhaka?
        </h2>

        {/* Intro Paragraphs */}
        <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed mb-10">
          <p>
            Nanny working hours and costs in Dhaka depend on the type of childcare arrangement,
            experience and responsibilities. Some families need assistance for a few hours during
            the day, while others require full-day or 24-hour support.
          </p>
          <p>
            Before hiring, consider your daily schedule and agree on working hours, duties and
            payment to avoid misunderstandings.
          </p>
        </div>

        {/* Arrangement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Card 1: Part-Time Nanny Arrangements */}
          <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-2.5 py-1 rounded-md mb-3">
                Flexible Support
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Part-Time Nanny Arrangements
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  Part-time arrangements may suit parents who work during specific hours or need
                  help with childcare while managing other responsibilities.
                </p>
                <p>
                  Discuss the starting and finishing times, daily duties and whether additional
                  hours will require extra payment.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Full-Day, Overnight and Live-In Arrangements */}
          <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-2.5 py-1 rounded-md mb-3">
              Extended Support
            </span>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Full-Day, Overnight and Live-In Arrangements
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
              Families needing longer support can consider full-day, overnight or live-in
              arrangements.
            </p>
            <p className="text-sm font-semibold text-slate-800 mb-2">
              Clarify the following before agreeing:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-4">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
                <span>Working hours, rest periods and weekly holidays.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
                <span>Food, accommodation and sleeping arrangements for live-in nannies.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
                <span>Handover responsibilities between parents and caregivers.</span>
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-slate-600 italic border-t border-slate-200 pt-3">
              A 24-hour arrangement should include clear rest and break arrangements rather than
              assuming continuous work.
            </p>
          </div>
        </div>

        {/* Subsection: What Factors Affect Nanny Costs in Dhaka? */}
        <div className="mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            What Factors Affect Nanny Costs in Dhaka?
          </h3>
          <p className="text-base text-slate-700 leading-relaxed mb-4">
            The cost of hiring a nanny can vary depending on:
          </p>

          <ul className="space-y-2.5 mb-6 text-slate-700 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
              <span>Working hours and whether the arrangement is part-time or full-day.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
              <span>Previous childcare experience and the baby&apos;s age.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
              <span>Agreed responsibilities, location and accommodation requirements.</span>
            </li>
          </ul>

          <p className="text-base text-slate-700 leading-relaxed mb-4">
            For reference, the following are the current service rates provided by Healthcare at
            Home Bangladesh (HCAH):
          </p>

          {/* HCAH Rates Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs mb-3">
            <table className="min-w-full divide-y divide-slate-200 text-left">
              <thead className="bg-teal-700 text-white">
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 px-5 text-sm font-semibold tracking-wide uppercase"
                  >
                    Service arrangement
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-5 text-sm font-semibold tracking-wide uppercase"
                  >
                    Daily rate
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-5 text-sm font-semibold tracking-wide uppercase"
                  >
                    Monthly rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {hcahRates.map((rate) => (
                  <tr
                    key={rate.arrangement}
                    className="odd:bg-white even:bg-slate-50/70 hover:bg-teal-50/40 transition-colors"
                  >
                    <td className="py-4 px-5 text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap">
                      {rate.arrangement}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-semibold text-teal-700 whitespace-nowrap">
                      {rate.dailyRate}
                    </td>
                    <td className="py-4 px-5 text-sm sm:text-base font-semibold text-teal-700 whitespace-nowrap">
                      {rate.monthlyRate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 italic">
            These are HCAH&apos;s stated rates, not a fixed market price across Dhaka.
          </p>
        </div>

        {/* Subsection: What Should Parents Agree on Before Hiring? */}
        <div className="mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            What Should Parents Agree on Before Hiring?
          </h3>
          <p className="text-base text-slate-700 leading-relaxed">
            Confirm payment dates, weekly holidays, overtime charges, additional duties and
            replacement arrangements. Put the agreed responsibilities and working conditions in
            writing so both parties understand their commitments.
          </p>
        </div>

        {/* Practical Tip Callout */}
        <div className="p-5 sm:p-6 rounded-2xl bg-teal-50/80 border-l-4 border-teal-600 text-slate-800">
          <p className="text-sm sm:text-base leading-relaxed">
            <strong className="font-bold text-teal-900">Practical tip:</strong> Discuss all charges
            before hiring and confirm whether food, transport or other additional expenses are
            included.
          </p>
        </div>
      </div>
    </section>
    
   <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 bg-white text-slate-800">
      {/* Main Title & Intro */}
      <header className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 leading-snug">
          Healthcare at Home Bangladesh: Baby Care at Home in Dhaka
        </h1>
        <p className="text-slate-700 leading-relaxed">
          Parents looking for organised healthcare and childcare support at home in Dhaka can also explore{' '}
          <a
            href="https://hcah.mrg.com.bd/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
          >
            Healthcare at Home Bangladesh
          </a>{' '}
          (HCAH). Its services cover different family needs, including{' '}
          <a
            href="https://hcah.mrg.com.bd/nanycare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
          >
            baby home care
          </a>
          , caregiver support at home, medical caregiver services, medical assistants, home nursing by Diploma and BSc-qualified nurses, and home physiotherapy. These services allow families to explore different types of professional support at home, depending on their care requirements.
        </p>
      </header>

      {/* About Healthcare at Home Bangladesh */}
      <section className="mb-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          About Healthcare at Home Bangladesh
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Healthcare at Home Bangladesh (HCAH) operates from Gulshan-2, Dhaka, providing home-based support for families with different care needs. Its services bring together childcare, personal care and healthcare assistance, covering both everyday support and more specialised requirements.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Through its range of services, families can explore assistance from caregivers, medical caregivers, medical assistants, Diploma and BSc-qualified nurses, and physiotherapists.
        </p>
        <p className="text-slate-700 leading-relaxed">
          For parents considering nanny services, HCAH also provides a dedicated baby-care option for families looking for assistance with newborns, infants, toddlers and young children.
        </p>
      </section>

      {/* Exploring Baby Care Support Through HCAH */}
      <section className="mb-8 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          Exploring Baby Care Support Through HCAH
        </h2>
        <p className="text-slate-700 leading-relaxed">
          According to its website, HCAH offers nanny care for newborns, infants, toddlers and young children. The service covers everyday childcare activities, including:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          {CHILD_CARE_ACTIVITIES.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
        <p className="text-slate-700 leading-relaxed">
          Parents should discuss their child&apos;s age and specific requirements with the HCAH team before arranging a service. It is also important to confirm the assigned nanny&apos;s experience, responsibilities, working hours, availability and current charges.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Looking for baby-care assistance at home?{' '}
          <a
            href="https://hcah.mrg.com.bd/nanycare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
          >
            Explore Healthcare at Home Bangladesh&apos;s baby-care service
          </a>{' '}
          to learn more about the available support.
        </p>
      </section>

      {/* How to Contact Healthcare at Home Bangladesh */}
      <section className="border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          How to Contact Healthcare at Home Bangladesh
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Families interested in baby-care assistance can contact HCAH directly to discuss their requirements.
        </p>

        <div className="space-y-2.5 text-slate-700 border-t border-b border-slate-100 py-4">
          <p>
            <span className="font-semibold text-slate-900">Website:</span>{' '}
            <a
              href="https://hcah.mrg.com.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
            >
              Healthcare at Home Bangladesh
            </a>
          </p>

          <p className="flex items-center gap-2">
            <span className="font-semibold text-slate-900">Location:</span>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              Go to Map Address
            </a>
          </p>

          <p>
            <span className="font-semibold text-slate-900">Phone:</span>{' '}
            {CONTACT_PHONES.map((phone, index) => (
              <React.Fragment key={phone.tel}>
                <a href={`tel:${phone.tel}`} className="hover:text-teal-600">
                  {phone.label}
                </a>
                {index < CONTACT_PHONES.length - 1 && ' / '}
              </React.Fragment>
            ))}
          </p>
        </div>

        <p className="text-slate-700 leading-relaxed">
          Contact the team to confirm service details and discuss a suitable arrangement for your family.
        </p>
      </section>
    </article>


    <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 bg-white text-slate-800">
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          Conclusion: Make an Informed Decision Before Hiring a Nanny
        </h2>
        <p className="text-slate-700 leading-relaxed">
          Choosing the right nanny requires careful consideration of experience, communication, reliability and safety. Before hiring, make sure the responsibilities, working hours and payment arrangements are clearly agreed upon. Most importantly, choose childcare based on your baby&apos;s age, daily routine and individual needs rather than availability or cost alone.
        </p>
        <p className="text-slate-700 leading-relaxed">
          If you need additional support at home,{' '}
          <a
            href="https://hcah.mrg.com.bd/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
          >
            Healthcare at Home Bangladesh
          </a>{' '}
          (HCAH) also offers baby-care assistance alongside other home healthcare services. You can explore{' '}
          <a
            href="https://hcah.mrg.com.bd/nanycare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-2 font-medium"
          >
            HCAH&apos;s baby-care service
          </a>{' '}
          to learn more and discuss a suitable arrangement for your family.
        </p>
      </div>
    </section>

    <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 bg-white text-slate-800">
      <div className="border-t border-slate-200 pt-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
          Frequently Asked Questions (FAQs)
        </h2>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {FAQ_ITEMS.map((item,  ) => {
          

            return (
              <div key={item.question} className="bg-white">
                <button
                  type="button"
            
               
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-slate-900 leading-snug">
                    {item.question}
                  </span>
                  
                </button>

               
                  <div className="px-5 pb-4 pt-1 text-slate-700 leading-relaxed bg-slate-50/60">
                    <p>{item.answer}</p>
                  </div>
             
              </div>
            );
          })}
        </div>
      </div>
    </section>
          </div>
     );
};

export default NannyServicesforBabyinDhaka;