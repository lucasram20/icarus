import React from 'react';

const CTA = () => {
  return (
    <section className="container mx-auto py-12">
      <div className="bg-neutral-light dark:bg-neutral-dark rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-4 text-center md:text-left">
          <h3 className="text-4xl font-medium">Let's make things happen</h3>
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
          <a className="inline-block bg-neutral-dark text-background-light dark:bg-background-light dark:text-neutral-dark font-medium rounded-lg px-8 py-5 mt-4 hover:opacity-90 transition-opacity" href="#">Get your free proposal</a>
        </div>
        <div className="hidden md:block">
          <img alt="Decorative abstract graphics with stars and shapes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1yBzP2jrCfZDd-azctN6YHbFpsX7OUHCrIFzCKMqw7E-OcRHYBQFKmNUg6vQvrHOIuDPahw_wbd843EgMHdLnmWdi-aHQ5ts7_yDq9DALHkf1CI1lyakdZCAUCzgh7csoU0_bfmq-84Zulhxi2fs3MVW9IE4fTXGlS89Wv3Kqygx2yikmP3T1Z4q9RsNmWB6vjLMDT6JIr1Ya11pHSY6b-iAmrbrue5LQS3WXb6xi5DpAeAJbi7AoYn4oY8uE9-orUHbS1ad03Xk" />
        </div>
      </div>
    </section>
  );
};

export default CTA;
