import React, { useState } from 'react';

const WorkingProcess = () => {
  const [openAccordion, setOpenAccordion] = useState(1);

  const toggleAccordion = (accordionNumber) => {
    setOpenAccordion(openAccordion === accordionNumber ? null : accordionNumber);
  };

  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Our Working Process</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">Step-by-Step Guide to Achieving Your Business Goals</p>
      </div>
      <div className="space-y-4">
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`rounded-t-3xl p-8 ${openAccordion === 1 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(1)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 1 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>01</span> Consultation</h3>
              <button className={`rounded-full p-2 ${openAccordion === 1 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 1 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 1 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.</p>
            )}
          </div>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`p-8 ${openAccordion === 2 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(2)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 2 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>02</span> Research and Strategy Development</h3>
              <button className={`rounded-full p-2 ${openAccordion === 2 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 2 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 2 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">Based on the consultation, we will conduct thorough research and analysis of your industry, competitors, and target audience. This will help us develop a comprehensive digital marketing strategy that is tailored to your specific needs and goals.</p>
            )}
          </div>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`p-8 ${openAccordion === 3 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(3)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 3 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>03</span> Implementation</h3>
              <button className={`rounded-full p-2 ${openAccordion === 3 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 3 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 3 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">Once the strategy is finalized, we will begin the implementation process. This may include optimizing your website for search engines, creating and managing pay-per-click campaigns, developing content, and managing your social media presence.</p>
            )}
          </div>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`p-8 ${openAccordion === 4 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(4)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 4 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>04</span> Monitoring and Optimization</h3>
              <button className={`rounded-full p-2 ${openAccordion === 4 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 4 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 4 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">We will continuously monitor the performance of your campaigns and make adjustments as needed to ensure that they are meeting your goals. This may include A/B testing, keyword analysis, and other optimization techniques.</p>
            )}
          </div>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`p-8 ${openAccordion === 5 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(5)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 5 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>05</span> Reporting and Communication</h3>
              <button className={`rounded-full p-2 ${openAccordion === 5 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 5 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 5 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">We will provide you with regular reports on the performance of your campaigns and communicate with you on a regular basis to ensure that you are informed and up-to-date on our progress.</p>
            )}
          </div>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl">
          <div className={`p-8 ${openAccordion === 6 ? 'bg-primary text-neutral-dark' : 'bg-neutral-light dark:bg-neutral-dark'}`}>
            <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleAccordion(6)}>
              <h3 className="text-3xl font-medium"><span className={`${openAccordion === 6 ? 'text-neutral-dark/60' : 'text-neutral-dark/60 dark:text-neutral-light/60'}`}>06</span> Continual Improvement</h3>
              <button className={`rounded-full p-2 ${openAccordion === 6 ? 'bg-white' : 'bg-white dark:bg-neutral-dark border border-border-light dark:border-border-dark'}`}>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d={openAccordion === 6 ? "M20 12H4" : "M12 4v16m8-8H4"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </div>
            {openAccordion === 6 && (
              <p className="mt-4 border-t border-neutral-dark/30 pt-4">We are committed to continuous improvement and will work with you to ensure that your digital marketing efforts are always evolving and improving. This may include exploring new technologies, testing new strategies, and staying up-to-date on the latest industry trends.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;
