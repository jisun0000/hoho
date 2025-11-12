import React from 'react';
import Header from '../components/Header';
import Button from '../components/Button';

const navLinks = [
  { href: '#', label: 'AI First' },
  { href: '#', label: 'Technology' },
  { href: '#', label: 'Design' },
];

const relatedVideos = [
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6EC7Gex2we7Jxd4DLoVdQfekZiIKqkol3W9-I6bbZ9pt8GpFR6UzfjT5q7Y7mAZR-RTQCmR1-Jg_0v8EHl6U8BzmwYT1jtNmqQEYuHIW0FKIII-jk1qVRHh6_z5pqmIXhYVuQWV-oxUsXwU9jHvVX9HxSUlRqpDhR-gZNbWFgWf9awmDgBlQRqWnAZVt488ErIrwaWJVP2UxSWohXMC9CBptjVD3ZG2pfIGUFdZbfk-n0BB1OHuDXZsmLnHcxww5znqT6PHbUCaE',
    title: 'Neural Networks from Scratch',
    author: 'TechBlog',
    views: '25K views',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8cyOVidhAu2BUDgyYiL5KZJ-OVnRQj0BKbZx6GxYF5fDgqVFqK2M-xIntSnxv1jjb7ztPqokARzEgBgkt-vnRRoSoPGLyaj1ttUF4cE0oXYulTrgXwKUQKbtev_YHkOkynPkeC7a5e9DvEv4dFH7t_8q1iTOVw-eZX14XFXacHHvYqqAVvg28rLT9K01bdZQiLYCu6PSGG4S6i6LQ_z1CPPfxtUUaAtp3XktcUbKr7_FCyhOYz3rYbz0fLcCKRIjp87hWnZwJDn4',
    title: 'Mastering Cloud Deployments with Kubernetes',
    author: 'TechBlog',
    views: '18K views',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoUIF0rIVug4zyonIiRMhLl0Yb_RE-fIonAX16E13Y04M-0ynruVFZfTtMz64C0AalLPwyzSty84-v-mWUCFu4QdSCgpegUun7Qj0CcV4plTgZG_7pRc-QlGkIo9mUKeWFkxLWqhIzoF0SWORENBM6DLrJTlYH75H2Yxw3v92Xv6P9PgXH0kZtsNZM4oyQL3HHil5OjGkBp5ksPDY7NZskXKizCw7u85X29Hi13XF2h1bZuXv9gbkB2vU067knA32EjgLWr2mboTw',
    title: 'Data Visualization for Big Data',
    author: 'TechBlog',
    views: '32K views',
  },
];

const ShareButton: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
  <button className="flex items-center gap-2 bg-surface-dark py-2 px-4 text-center rounded-full border border-border-dark hover:bg-border-dark transition-colors">
    <span className="material-symbols-outlined !text-xl text-text-dark">{icon}</span>
    <p className="text-text-dark text-sm font-medium leading-normal">{label}</p>
  </button>
);

const Screen2: React.FC = () => {
  return (
    <div className="bg-background-dark font-display text-text-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <Header navLinks={navLinks} actionButton={<Button>Subscribe</Button>} />
          <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-4xl mx-auto">
                <div
                  className="relative flex items-center justify-center bg-gray-900 bg-cover bg-center aspect-video rounded-xl shadow-lg overflow-hidden"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBonASZLklTXAUAStwMvCvMQGMI8OHQtZHwQsP_HrmHu3-AcVGR1rN8luKougUPWFN0XvoD6rZzzOXuGTcBAmxWYjjyIaWtDIekrPVonVhdJSeRAvNFXTEE8QIZje0VZfCfWnQW2wmpD1M_vbJRsDEv6UX3hiZu9b12yg50o6kTOgoAK_XhPKILGFQvKCjYNvVT9fAGG3ScozehPliJU0VRPRtcrejOgoV75oc3Po2Oz-TYv11k1bQLBI5wLk9Ic4s7IRL7jWlfyEc")' }}
                >
                  <button className="flex shrink-0 items-center justify-center rounded-full size-20 bg-black/50 text-white hover:bg-primary transition-all duration-300 transform hover:scale-110">
                    <span className="material-symbols-outlined !text-5xl">play_arrow</span>
                  </button>
                  <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex h-5 items-center justify-center">
                      <div className="h-1.5 flex-[0.25] rounded-l-full bg-primary"></div>
                      <div className="relative">
                        <div className="absolute -left-2 -top-1.5 size-4 rounded-full bg-white ring-2 ring-primary"></div>
                      </div>
                      <div className="h-1.5 flex-[0.75] rounded-r-full bg-white/40"></div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-white text-xs font-medium leading-normal tracking-[0.015em]">12:35</p>
                      <p className="text-white text-xs font-medium leading-normal tracking-[0.015em]">48:19</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full max-w-3xl mx-auto mt-8">
                <div className="flex flex-col gap-4 mb-6">
                  <p className="text-heading-dark text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">A Deep Dive into the Future of AI</p>
                  <p className="text-text-secondary-dark text-base font-normal leading-normal">Published on August 15, 2024 by Jane Doe • 12,543 views</p>
                </div>
                <div className="prose prose-lg dark:prose-invert max-w-none text-text-dark">
                  <p>In this in-depth session, we explore the trajectory of artificial intelligence, from current machine learning models to the frontiers of AGI. We'll cover the ethical implications, potential societal impacts, and the groundbreaking technologies that are paving the way for a new era of innovation. This video is for developers, tech leaders, and anyone curious about how AI will shape our world.</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-y border-border-dark py-4 my-6">
                  <p className="text-text-dark font-semibold mr-4">Share:</p>
                  <div className="flex flex-wrap gap-2">
                    <ShareButton icon="share" label="Share" />
                    <ShareButton icon="content_copy" label="Copy Link" />
                  </div>
                </div>
              </div>
              <div className="w-full mt-12 mb-16">
                <h3 className="text-xl font-bold text-heading-dark mb-6 text-center">Related Videos</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedVideos.map((video, index) => (
                    <a key={index} className="flex flex-col gap-4 group" href="#">
                      <img className="w-full aspect-video object-cover rounded-lg" alt={video.title} src={video.thumbnailUrl} />
                      <div className="flex flex-col">
                        <p className="font-semibold text-text-dark group-hover:text-primary leading-snug transition-colors">{video.title}</p>
                        <p className="text-sm text-text-secondary-dark mt-1">{video.author} • {video.views}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Screen2;
