import React from 'react';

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
     return (
          <div>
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
          </div>
     );
};

export default NannyServicesforBabyinDhaka;