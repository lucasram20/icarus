import React from 'react';

const Services = () => {
  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Services</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-neutral-light dark:bg-neutral-dark">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl"><span className="highlight text-neutral-dark">Search engine optimization</span></h3>
            <img alt="Illustration for search engine optimization" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABTQXH9-GkkEStOftyJkkZdErK61HT5ZUndJhZQy2HfRkyX7eOvdOx20wizSqEbsVkWGZMBOTWwFov62XTiQs_eBVe6u8vR-j4ZHKrPcfHZsNlqlaDSSX-mQw9ybuXVXvMZZzCKAc7-kZPfNR3qJHteE9fgJDwrpGtmCiI_71iZqfus3HJM21CdTD7j7dUBAU2vzEHl9PcFjoM9639Q5BrevSXqLDQRjZMZszFN1OD_JVKGAL5iZYsZqRBnA-SCjVCi5JxJ6MJpTE" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium text-neutral-dark dark:text-neutral-light hover:underline" href="#">
            <div className="bg-neutral-dark dark:bg-neutral-light rounded-full p-2">
              <svg className="text-neutral-light dark:text-neutral-dark" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-primary">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl text-neutral-dark"><span className="highlight bg-white text-neutral-dark">Pay-per-click advertising</span></h3>
            <img alt="Illustration for pay-per-click advertising" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCow9mYe8l5coWckuV6PISD0kUbB2jloRbbO8Z9sGXyIOYC4pu7H4-q5xVp15vAwBnslN0iVKUrjHzACeVfocKs5B3utITwqK5znn7uWxPuVTY6uQlDHfzQRWTeVEfUAIL4Y-cHhE5Iwk9wSqEatvTny8FknuUx-8_7XQb8rHkxB6277xeX-GBBRjY1yjNvQMED55nK3kJrP9Uacbk8deTn4tJ20LmUwhnFvvwTvbIUwMmRpPUr7m7z8DF_UDaRiPzLs2Fd77DHmYs" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium text-neutral-dark hover:underline" href="#">
            <div className="bg-neutral-dark rounded-full p-2">
              <svg className="text-white" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-neutral-dark text-white">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl"><span className="highlight bg-white text-neutral-dark">Social Media Marketing</span></h3>
            <img alt="Illustration for social media marketing" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4vJopPhnHmTJY5DNmpc1Q1JZUUpOit0elB6Fv4rIhrI5MCeaGiQORdoRgwROkX_rq03x-4UzUHHTuADPXrZt22rOJoP4uXxpxdAwf68ZEmQubxg88wec2k0PHSoQC25eudW_K3NYmN9sii3d4Qzcl2eNAuCyUETn7zup0X4awYjmpCrnnWQ-28z7isWm3o8ilIeUwj83xlBXdFLLRZ6-rqM4ClJArELxXqZ7ZFL6JQrVinv6TW6QUqLy_e52PAePt4AbD1yEbyLg" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium hover:underline" href="#">
            <div className="bg-white rounded-full p-2">
              <svg className="text-neutral-dark" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-neutral-light dark:bg-neutral-dark">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl"><span className="highlight text-neutral-dark">Email Marketing</span></h3>
            <img alt="Illustration for email marketing" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHWAkFfbXFIR1iLwa15aRPsPxa3qvN1QoP0hVmpbChYzwh27_RChF4R-MnynlZu42uSxs9FMd4PPA_w2dkVNTBsqlhsj4HS48EhjY7p8M5SNafqqKskimRO27bgt93lyfsQjE7nyOwTfVA8RX2x-0f3C2KehqHm3Jok3NKUPykjcsLyxnMWA7qQgtnxF6fZAE-MsGgNgc8vqb3YlO9ElUeGBIKB1LTFTmsBsRkJjQOmRPdBmvbM8Ky2ZQLnCY8IDJ0PklOOLASVbg" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium text-neutral-dark dark:text-neutral-light hover:underline" href="#">
            <div className="bg-neutral-dark dark:bg-neutral-light rounded-full p-2">
              <svg className="text-neutral-light dark:text-neutral-dark" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-primary">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl text-neutral-dark"><span className="highlight bg-white text-neutral-dark">Content Creation</span></h3>
            <img alt="Illustration for content creation" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsXgmDOWjLdi8p5buuB60qxgUvKiZV7UX70NEaKXs49L8OFvVMXSjrK-9P50ws4yFqOSZEauKc1E7eP5_ka8yovgUoQD1oA9Fj4NFfYZgQAyKNxKc5ckJQ0UwSek2GqoADULQpwu_XOyX7azBasCRxCvZroOR9lGZ52ZWUJ87H6fYG-FfQGTHVK50VzJLgLV6XqM8yIu3QXaC6JnLhBl18pUU5F87kn18d5Jfno_HksYsjlFrwoTFn2bkngC3GMyWnZubNgZlDdvo" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium text-neutral-dark hover:underline" href="#">
            <div className="bg-neutral-dark rounded-full p-2">
              <svg className="text-white" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8 bg-neutral-dark text-white">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-3xl"><span className="highlight bg-white text-neutral-dark">Analytics and Tracking</span></h3>
            <img alt="Illustration for analytics and tracking" className="hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2x4VN1G9kekZycc6c1eTVG4Hup3dFqui2jeOTJiJeQjMTUpzRFcXP9QZsBwAM3fExvKOjxFo2OoqHLKVfqiLW2gFY20sZDSjyifI1Jxe_lrwqf4GLf_BF2pVWUA_OgM9ISc8Tay9je4hTDSP24_lPCClwOtxW9En7vuHtkVZ-BviPfy4CuW0-oYvoBYKy2DwLf2JbGCpVR10CXPoZf7g0dnNGdymba65KguR4Qdu63KUBTi4MxobC1zfFxQHmcgx5wWOZzKfL6sI" />
          </div>
          <a className="inline-flex items-center gap-3 font-medium hover:underline" href="#">
            <div className="bg-white rounded-full p-2">
              <svg className="text-neutral-dark" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            Learn more
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
