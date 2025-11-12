import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';

const navLinks = [
  { href: '#', label: 'AI First' },
  { href: '#', label: 'Technology' },
  { href: '#', label: 'Design' },
];

const blogPosts = [
  {
    title: 'Getting Started with Quantum Computing',
    description: 'Explore the fundamentals of quantum mechanics and how they apply to computing, with practical first steps.',
    author: 'Jane Doe',
    type: 'Article' as 'Article' | 'Video',
  },
  {
    title: 'Building Scalable Cloud Native Apps',
    description: 'A video walkthrough of architecting and deploying applications designed for the cloud.',
    author: 'John Smith',
    type: 'Video' as 'Article' | 'Video',
  },
  {
    title: 'The Essential Guide to Data Security in 2024',
    description: 'Best practices and key considerations for protecting your data in an evolving threat landscape.',
    author: 'Alex Ray',
    type: 'Article' as 'Article' | 'Video',
  },
  {
    title: 'Deep Learning Fundamentals',
    description: 'An introduction to neural networks, their architectures, and how they learn from data.',
    author: 'Emily Carter',
    type: 'Article' as 'Article' | 'Video',
  },
  {
    title: 'Migrating to a Multi-Cloud Environment',
    description: 'Strategies and challenges when moving your infrastructure to a multi-cloud setup.',
    author: 'Ben Adams',
    type: 'Video' as 'Article' | 'Video',
  },
  {
    title: 'Data Lakes vs. Data Warehouses',
    description: 'Understand the key differences and choose the right data storage solution for your needs.',
    author: 'Olivia Chen',
    type: 'Article' as 'Article' | 'Video',
  },
];

const Screen3: React.FC = () => {
  return (
    <div className="bg-background-dark font-display text-text-dark">
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-6xl flex-1 px-4 md:px-10">
              <Header
                navLinks={navLinks}
                actionButton={
                  <div className="flex flex-1 justify-end gap-2 sm:gap-4">
                    <Button variant="secondary" className="hidden sm:flex !rounded-md">
                      Contact sales
                    </Button>
                    <Button className="!bg-gray-200 !text-gray-900 !rounded-md">
                      Try now
                    </Button>
                  </div>
                }
              />
              <main className="w-full">
                <div className="py-20 md:py-28 text-center">
                  <div className="max-w-3xl mx-auto flex flex-col items-center gap-6 px-4">
                    <h1 className="text-4xl font-bold leading-tight tracking-[-0.02em] md:text-6xl text-gray-200">
                      Get inspired by what you can do with DIV.
                    </h1>
                    <p className="text-lg font-normal leading-relaxed text-subtext-dark md:text-xl">
                      Discover our latest insights, tutorials, and success stories. Start creating with our powerful platform, whether you're working solo or with a team.
                    </p>
                  </div>
                </div>
                <section className="pb-16">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 pb-8 gap-4">
                    <SearchBar placeholder="Search" />
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      <Button className="!rounded-full !h-8 !px-4 !bg-[#1A1A1A] !text-text-dark !border !border-border-dark">
                        All
                      </Button>
                      <Button className="!rounded-full !h-8 !px-4 !bg-[#1A1A1A] !text-text-dark !border !border-border-dark hover:!bg-border-dark">
                        Articles
                      </Button>
                      <Button className="!rounded-full !h-8 !px-4 !bg-[#1A1A1A] !text-text-dark !border !border-border-dark hover:!bg-border-dark">
                        Videos
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                    {blogPosts.map((post, index) => (
                      <BlogCard key={index} {...post} />
                    ))}
                  </div>
                  <div className="flex justify-center pt-8">
                    <Button
                      variant="secondary"
                      className="!rounded-md !h-10 !px-5 !bg-border-dark !text-text-dark hover:!bg-gray-700"
                    >
                      Load More
                    </Button>
                  </div>
                </section>
              </main>
              <Footer links={[{ href: '#', label: 'About Us' }, { href: '#', label: 'Careers' }, { href: '#', label: 'Contact' }]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen3;
