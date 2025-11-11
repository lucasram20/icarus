import React from 'react';

const ContactUs = () => {
  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Contact Us</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
      </div>
      <div className="bg-neutral-light dark:bg-neutral-dark rounded-3xl p-8 md:p-16 grid lg:grid-cols-2 gap-16">
        <form className="space-y-6">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input defaultChecked className="form-radio text-primary focus:ring-primary bg-transparent border-border-light dark:border-border-dark" name="contact_type" type="radio" value="say_hi" />
              <span>Say Hi</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input className="form-radio text-primary focus:ring-primary bg-transparent border-border-light dark:border-border-dark" name="contact_type" type="radio" value="get_quote" />
              <span>Get a Quote</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="name">Name</label>
            <input className="w-full bg-neutral-light dark:bg-neutral-dark border border-border-light dark:border-border-dark rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" id="name" name="name" placeholder="Name" type="text" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">Email*</label>
            <input className="w-full bg-neutral-light dark:bg-neutral-dark border border-border-light dark:border-border-dark rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" id="email" name="email" placeholder="Email" required type="email" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="message">Message*</label>
            <textarea className="w-full bg-neutral-light dark:bg-neutral-dark border border-border-light dark:border-border-dark rounded-lg px-4 py-3 focus:ring-primary focus:border-primary" id="message" name="message" placeholder="Message" required rows="4"></textarea>
          </div>
          <button className="w-full bg-neutral-dark text-background-light dark:bg-background-light dark:text-neutral-dark font-medium rounded-lg px-8 py-5 hover:opacity-90 transition-opacity" type="submit">Send Message</button>
        </form>
        <div className="hidden lg:flex justify-center items-center">
          <img alt="Decorative abstract graphics for contact section" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUKw-IV5fOSfUdHe7o7oLIgfs2qaFMaF7uT6tKCmUjtaXYfP7VMJ31c90EPcxyBzwBHKNuUbiHyxZVfdriuCTzU9jKomgrAIk8kkVx3_5MjtvTi6HuVK-B-KTZOo2t2Gho58dcNUCFfXm7xsEEGSUJc5P1yUrNSqYq4v2PbXiqh9FbB_pxKrCOmkScan6jhztlWDHJ0PmNmnrqxJP2nuNJfDpk5w_J5cb3aCA_An1DfvrEmfC2elviI98fszXVIiUWfBxqH1tXJpw" />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
