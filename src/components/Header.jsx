import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm py-4">
      <div className="container mx-auto flex justify-between items-center">
        <a className="flex items-center gap-2" href="#">
          <svg className="fill-current" fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0L20.3923 20.3923L12 24L3.6077 20.3923L12 0Z"></path>
          </svg>
          <span className="text-xl font-bold">Positivus</span>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          <a className="hover:text-primary transition-colors" href="#">About us</a>
          <a className="hover:text-primary transition-colors" href="#">Services</a>
          <a className="hover:text-primary transition-colors" href="#">Use Cases</a>
          <a className="hover:text-primary transition-colors" href="#">Pricing</a>
          <a className="hover:text-primary transition-colors" href="#">Blog</a>
        </nav>
        <a className="hidden lg:block border border-border-light dark:border-border-dark rounded-lg px-8 py-3 hover:bg-neutral-light dark:hover:bg-neutral-dark transition-colors" href="#">Request a quote</a>
        <button className="lg:hidden">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16m-7 6h7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
