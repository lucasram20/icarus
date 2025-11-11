import React from 'react';

const CaseStudies = () => {
  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Case Studies</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
      </div>
      <div className="bg-neutral-dark text-white rounded-3xl p-8 md:p-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="border-r-0 md:border-r border-white/20 pr-0 md:pr-8">
            <p className="mb-8">For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
            <a className="text-primary flex items-center gap-2 hover:underline" href="#">Learn more
              <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </a>
          </div>
          <div className="border-r-0 md:border-r border-white/20 pr-0 md:pr-8">
            <p className="mb-8">For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.</p>
            <a className="text-primary flex items-center gap-2 hover:underline" href="#">Learn more
              <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </a>
          </div>
          <div>
            <p className="mb-8">For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.</p>
            <a className="text-primary flex items-center gap-2 hover:underline" href="#">Learn more
              <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
