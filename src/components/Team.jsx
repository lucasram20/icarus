import React from 'react';

const Team = () => {
  return (
    <section className="container mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-6 items-start mb-12">
        <h2 className="text-4xl md:text-5xl font-medium"><span className="highlight text-neutral-dark">Team</span></h2>
        <p className="md:max-w-xl text-lg text-neutral-dark/80 dark:text-neutral-light/80">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of John Smith" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1eoW4UbAws7JYdtQw5Ax1ryy09LIadW5zXxb2aN0J-MXcWj86CmzfGm8AG6Ke6csj6HmD8JVYB4vyGOmdo_D-CiCgNgrqGNuHD8lmjqWAoL5fjTXc-MVGl04gaBkXnbD85zwUBdoa49HoAt42vinU2ymE9JkRqqcKv6lzbLy2VUhvn4eSc8wFxTaA3jyicdDGO40U2sRVaLqEGvYwCAnUYoBGiJaUzq5ffQkvB_vdRGNusGys9wV9-OBCcjA3QtIOG_wezqBRU4U" />
              <div>
                <h4 className="text-xl font-medium">John Smith</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">CEO and Founder</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy</p>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of Jane Doe" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyZgitUyUHId3F8iZinsE4bnhEq2zBwZsEyU7efIIIFHu66m7e_aDLY75G0TiQo80sNj-cQGQb4PsQnlNy01J6c3MluUzFUbKf8cz_06Io79nU_GfDCMz77X7ybW_RntWX3ghHw1Uft18bxdf6q_fw2GX85atAafhhlvhQZ1K7ztuRIoY_Mb4V8UqAHsXbXVDRmWCTR0SzWanXvZUjYD4qmnAqXM2p0Zm3utKmD11qv3zBZ9mvVezTL0gLH3YtN7o8rmL2XxDtzz0" />
              <div>
                <h4 className="text-xl font-medium">Jane Doe</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">Director of Operations</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">7+ years of experience in project management and team leadership. Strong organizational and communication skills</p>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of Michael Brown" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1SZGH4jXro2zbfcrULh2MgemNhXJOfkLPLtfI8ehrwmed4vnjjogEoP4yzKAYlUnzdyrUjSJ9wRgPMTo6bwT4ZxYMrpueQByOoheFXIQuiABM80EDiPqCTMD_Mszrn8QAL1UM8sIBJ9NunMQm2mwOZLQeBjjul0SQZq_AayVwe4M4pknsw5gRm5WiWAxDKRRHB6jo5I4mifX-mhE4uO355mcHdPQymAQcoCBs9jz52GW1rnYbRPkqRDZiElRV4pApa1f0O_H-1Fs" />
              <div>
                <h4 className="text-xl font-medium">Michael Brown</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">Senior SEO Specialist</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization</p>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of Emily Johnson" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyrzeDhjZgCfnzIFwXxurOfjfdv90Ea-pm_PqBQGu_yatPWglFoJF5k0H5Z4g_y5svj_YVKhMm7hFPXbzCWNmPI2frLCYFa_HjrWr5-Zas0AeEzQ6HJllgaGznM8JL_PQwrg7oZHJVIZYSxnD5qe4b3pNo7eQpI4KX4I80y4gM_o6Wlzl7U42_XgnR2iqYaPp5T-U5bvSq_V84HXftnVjZ42DhauHGZthWvZTUs_4MwyjUduA_4POB5wQv8A8vFsSXCPicfkCwxXY" />
              <div>
                <h4 className="text-xl font-medium">Emily Johnson</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">PPC Manager</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis</p>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of Brian Williams" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZx9hLjjpXsPa4uJTyyNNXlSyMXWTRARNpgvby1pwgMI6UrXi6VVaq1KAKwbPBO5F_HwqdrdOrn0QisNfkArnyuLAFZvn5jG26tEh9wO3CEYbElOJHghOHn5lxF_v43_w1jbmd5AyF74f-AUiVKdYs7-i8hnb_A0nKBHOHwV5Nx2lOBYJcVQpcMfkalnKxew0zTT4M3p72T2PdhqfpWeCtFExNDga_9gOzoZNaW80w5iBn5SBYPjd4xxxDNjHpA_Yd78Ha_vTqZcE" />
              <div>
                <h4 className="text-xl font-medium">Brian Williams</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">Social Media Specialist</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement</p>
        </div>
        <div className="border border-border-light dark:border-border-dark rounded-3xl p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <img alt="Profile picture of Sarah Kim" className="w-16 h-16 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZmKIejTFnzW05owo7nmBJZ5XsH5Esd_nNVPuXCgQT_gA94jrZVJhvHecRxJTizksLMBkQT0E3YmkT9_4HJQFx6pGJeV2G12vFeff7Q_VEvbTWyyPHa1uyLrN-u7zxuxbNop2eRu1ubfrJdqC28aDK0TwqoH1wwNbGCvSHWUX6PyCZTlQGCDASPt1WcTuYRMHgymne4nCKNhCv3VHDbF55TDuk4f888zCeka15xBym0IMHYGlLTv1SuugVmYdxJtRgOnfoIFu3yXI" />
              <div>
                <h4 className="text-xl font-medium">Sarah Kim</h4>
                <p className="text-neutral-dark/80 dark:text-neutral-light/80">Content Creator</p>
              </div>
            </div>
            <a className="bg-neutral-dark dark:bg-neutral-light text-neutral-light dark:text-neutral-dark p-3 rounded-full" href="#">
              <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
          <hr className="border-border-light dark:border-border-dark my-6" />
          <p className="text-neutral-dark/80 dark:text-neutral-light/80">2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries</p>
        </div>
      </div>
      <div className="text-center mt-12">
        <a className="inline-block bg-neutral-dark text-background-light dark:bg-background-light dark:text-neutral-dark font-medium rounded-lg px-8 py-5 hover:opacity-90 transition-opacity" href="#">See all team</a>
      </div>
    </section>
  );
};

export default Team;
