import React, { useState } from 'react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      title: "Marketing Director at XYZ Corp",
    },
    {
      quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "Jane Doe",
      title: "CEO at ABC Company",
    },
    {
      quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "Mark Johnson",
      title: "Founder of Startup Inc",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((currentSlide - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Testimonials</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">Hear from Our Satisfied Clients: Read Our Testimonials to Learn More About Our Digital Marketing Services</p>
      </div>
      <div className="bg-neutral-dark text-white rounded-3xl p-8 md:p-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`border rounded-3xl p-8 relative ${
                index === currentSlide
                  ? 'border-primary'
                  : 'border-white/20'
              } ${index !== currentSlide ? 'hidden lg:block' : ''}`}
            >
              <svg
                className={`absolute top-8 left-8 ${
                  index === currentSlide ? '' : 'text-white/20'
                }`}
                fill="none"
                height="49"
                viewBox="0 0 60 49"
                width="60"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.168 0.5C14.344 3.7 10.12 7.83333 6.5 12.9C2.872 17.9667 0.584 23.3333 0 29H12.5C12.5 24.1667 13.924 20.0333 16.772 16.6C19.62 13.1667 23.344 11.2333 27.944 10.8L25.316 23.3C23.236 33.3667 22.196 42.0667 22.196 49.4H35C35 44.4333 34.196 39.8667 32.588 35.7C30.98 31.5333 29.048 27.5667 26.792 23.8L32.264 0.5H19.168Z"
                  fill={index === currentSlide ? '#B9FF66' : 'currentColor'}
                ></path>
                <path
                  d="M46.168 0.5C41.344 3.7 37.12 7.83333 33.5 12.9C29.872 17.9667 27.584 23.3333 27 29H39.5C39.5 24.1667 40.924 20.0333 43.772 16.6C46.62 13.1667 50.344 11.2333 54.944 10.8L52.316 23.3C50.236 33.3667 49.196 42.0667 49.196 49.4H59.5C59.5 44.4333 58.696 39.8667 57.088 35.7C55.48 31.5333 53.548 27.5667 51.292 23.8L56.764 0.5H46.168Z"
                  fill={index === currentSlide ? '#B9FF66' : 'currentColor'}
                ></path>
              </svg>
              <p className="mt-20">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="text-primary font-medium">{testimonial.author}</p>
                <p>{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center gap-8 mt-12">
          <button
            className="border border-white rounded-full p-3 hover:bg-white/10 transition-colors"
            onClick={prevSlide}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <span
                key={index}
                className={`w-2.5 h-2.5 rounded-full ${
                  currentSlide === index ? 'bg-primary' : 'bg-white/30'
                }`}
              ></span>
            ))}
          </div>
          <button
            className="border border-white rounded-full p-3 hover:bg-white/10 transition-colors"
            onClick={nextSlide}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 5l7 7m0 0l-7 7m7-7H3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
