import React from 'react';

const Hero = () => {
  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-medium leading-tight">Navigating the digital landscape for success</h1>
          <p className="text-lg text-neutral-dark/80 dark:text-neutral-light/80">Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
          <a className="inline-block bg-neutral-dark text-background-light dark:bg-background-light dark:text-neutral-dark font-medium rounded-lg px-8 py-5 hover:opacity-90 transition-opacity" href="#">Book a consultation</a>
        </div>
        <div>
          <img alt="An abstract illustration of a megaphone with social media icons floating around it." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByCnio9lurb8qzPWM0kb-ZKG6_bN7pvLrjUhEkyI1Xq7ZIlNZVtBa3i5_Eo2Wd7lKRIywjmXXxz_kobJWXeQg6EuHf22rYD-1FtCEisoIB7LWRMeB60_ze6nOavzB3TaYgr84FOtmZsmmHwlgIM0oFnHHt6sgsSvVrGDq2mr221Q3UBqF0Zv74iGEmFeL3W38Myic8YlmbyKh6WL0gVGe9tR6BCF89KvTIHBnTmpc-DX53it1qJ2ExUYD0_zUi5JSZ4dZ1lD583zY" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
