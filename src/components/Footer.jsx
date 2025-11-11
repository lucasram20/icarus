import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-neutral-dark text-white rounded-3xl p-8 md:p-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <a className="flex items-center gap-2" href="#">
              <svg className="fill-current" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0L20.3923 20.3923L12 24L3.6077 20.3923L12 0Z"></path>
              </svg>
              <span className="text-xl font-bold">Positivus</span>
            </a>
            <nav className="flex flex-col gap-2 text-white/80">
              <a className="hover:text-primary transition-colors" href="#">About us</a>
              <a className="hover:text-primary transition-colors" href="#">Services</a>
              <a className="hover:text-primary transition-colors" href="#">Use Cases</a>
              <a className="hover:text-primary transition-colors" href="#">Pricing</a>
              <a className="hover:text-primary transition-colors" href="#">Blog</a>
            </nav>
            <div className="flex gap-4">
              <a className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-neutral-dark transition-colors" href="#"><svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg></a>
              <a className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-neutral-dark transition-colors" href="#"><svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.177-1.339.239-2.05.188.606 1.922 2.364 3.313 4.442 3.352-1.695 1.325-3.825 2.112-6.143 2.112-.403 0-.799-.024-1.189-.07 2.193 1.405 4.803 2.223 7.616 2.223 9.135 0 14.119-7.562 14.119-14.119v-.634c.969-.696 1.8-1.562 2.457-2.548z"></path></svg></a>
              <a className="bg-white/10 p-3 rounded-full hover:bg-primary hover:text-neutral-dark transition-colors" href="#"><svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"></path></svg></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium mb-4"><span className="highlight !bg-primary text-neutral-dark">Contact us:</span></h4>
            <div className="space-y-2 text-white/80">
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-neutral-light/10 dark:bg-white/10 p-8 rounded-lg flex flex-col md:flex-row gap-4">
              <input className="w-full bg-transparent border border-white rounded-lg px-4 py-3 text-white placeholder-white/80 focus:ring-primary focus:border-primary" placeholder="Email" type="email" />
              <button className="bg-primary text-neutral-dark font-medium rounded-lg px-8 py-3 w-full md:w-auto hover:opacity-90 transition-opacity">Subscribe to news</button>
            </div>
          </div>
        </div>
        <hr className="border-white/20 my-12" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/80">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a className="underline hover:text-primary transition-colors" href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
