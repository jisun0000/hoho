import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const navLinks = [
  { href: '#', label: 'AI First' },
  { href: '#', label: 'Technology' },
  { href: '#', label: 'Design' },
];

const relatedContent = [
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsIfhC9g6bL7XqDMzLJtGxdBNKTvz8wV05rQ7Ul10Lx_YD7ZT9We0o6Rax8rVvA-TmcYSj8yegi7MYpkWqdpeKkf0aoWl0HNBshvgdM5HSR0xFRiV0cjAglkI6s2iWBX4fMpKjefOfyf5qoZWRs67TtUVvsOKMG3E15Qf9taOnofYy_Cvvf3APpchGYxa0eCEkTz6-IzaF4dFiCu7BUE6BwHzygsfV3WSr3PouOAQeJ82jCRFcfeb2s2bZ3WK457KHHQf0sMqmYz8',
    title: 'Mastering State Management in React',
    description: 'A guide to Hooks, Context, and Redux.',
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_V-LywdESH3LHqaerpM6bv06VnEym--ZgsuCJQAj8C6_IfDrXC6fxmYVL6WAgiyWAl86EKtYyuD0s1yoAzgij9YJDJJ5CETsFDZsCRFSCmeXt24qRK4FnwYSvIQlSC_tm5Bitb2kZbX6MoO3Fam5-XV6YoxxULTcEn6rlJAU1MeDKvITbbXZUME3pkU3pb7X7WYVZ1tuevO2HcjUy-yNT2tgZPhs2tcVcxlLxb_kbVCuUxT6SXbiVKPvsRuVi-XqiV35g3EdUq6U',
    title: 'Advanced Python for Backend Developers',
    description: 'Exploring async, decorators, and more.',
  },
];

const Screen4: React.FC = () => {
  return (
    <div className="font-display bg-background-dark text-slate-300">
      <div className="relative flex min-h-screen w-full flex-col">
        <Header navLinks={navLinks} />
        <main className="flex w-full flex-1 justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex w-full max-w-4xl flex-col">
            <article className="mx-auto w-full max-w-3xl">
              <header className="mb-12 space-y-4">
                <div className="flex gap-2">
                  <div className="rounded-full border border-border-dark bg-surface-dark px-3 py-1">
                    <p className="text-sm font-medium leading-normal text-slate-300">Backend</p>
                  </div>
                  <div className="rounded-full border border-border-dark bg-surface-dark px-3 py-1">
                    <p className="text-sm font-medium leading-normal text-slate-300">Kubernetes</p>
                  </div>
                </div>
                <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                  Understanding Kubernetes: A Deep Dive into Container Orchestration
                </h1>
                <div className="flex items-center gap-4">
                  <div
                    className="h-10 w-10 flex-shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuClyGgVjAethSegFeyR9lHiS7J4CormDFymoK2OHStm1bpdtbXq54yBcHLOc2aAgjmN-tpDCEDgo5rXk-NMIb6nk10ZvftUNugChClUOrh0c1hkCKVEVLBHPLWBMvMr0XpU40IHh-fjR4HQFFmMY3hz7NENXOi1HwHzKupyh3bMDGi62ZRky_OlRG8edxWUNrx_uF9twbEhXlX2qtOCS2w2BpVgrG9lmeRdODde26Bb_T4jAPsrFOEvdPTHzisTnSn1C82YEOgzras")' }}
                  ></div>
                  <div className="flex flex-col">
                    <p className="font-medium text-white">Alex Doe</p>
                    <p className="text-sm text-slate-400">Published on Oct 26, 2023 · 12 min read</p>
                  </div>
                </div>
              </header>
              <figure className="mb-12">
                <div className="w-full overflow-hidden rounded-xl">
                  <img
                    className="h-auto w-full object-cover"
                    alt="An abstract representation of Kubernetes network connections on a dark background"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUSJ-UoefWUvbwvamC2_5ClK9GHp8xSMa8BZlQZRiP4FpF-WTelQwkNzbGh20eZUGyRQvc3FA8P1vVPYL_fsbqoL7RiqHrJdpr3U9dqCBFvD_ibI3t11xa6VDUtKHTG7s4eCDpUSAELlPFp6gOsLeWb5FRgEOgrWEzOQLsiJxHPJBVGTYtO7VF2i7bKmrYMmBgYlrgSAyoUsqOlSYsFcc4bi4-i4SLMlh6VfuPwasAIDtSn9Hzb1H0gFgzddqT5MhmQMPqCmona7Q"
                  />
                </div>
              </figure>
              <div className="prose prose-lg prose-slate max-w-none text-slate-300 dark:prose-invert">
                <p>
                  In today's cloud-native landscape, containerization has become the standard for deploying and managing applications. Docker revolutionized how we package software, but managing containers at scale introduces a new set of challenges. This is where Kubernetes, the de facto standard for container orchestration, comes into play.
                </p>
                <h2>The Core Concepts</h2>
                <p>
                  To truly understand Kubernetes, you must first grasp its fundamental building blocks. These components work together to provide a robust and resilient platform for your containerized applications.
                </p>
                <blockquote>
                  Kubernetes, also known as K8s, is an open-source system for automating deployment, scaling, and management of containerized applications.
                </blockquote>
                <h3>Pods, Nodes, and Clusters</h3>
                <p>
                  A <strong>Node</strong> is a worker machine in Kubernetes...
                </p>
              </div>
            </article>
            <hr className="my-16 border-border-dark" />
            <section className="space-y-8">
              <h2 className="text-2xl font-bold text-white">Related Content</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedContent.map((item, index) => (
                  <div key={index} className="group flex flex-col overflow-hidden rounded-xl border border-border-dark bg-surface-dark transition-colors hover:border-slate-700">
                    <img className="h-48 w-full object-cover" alt={item.title} src={item.imageUrl} />
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="flex-1 text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
        <Footer links={[{ href: '#', label: 'Privacy Policy' }, { href: '#', label: 'Terms of Service' }]} />
      </div>
    </div>
  );
};

export default Screen4;
