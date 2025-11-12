import React from 'react';

type BlogCardProps = {
  title: string;
  description: string;
  author: string;
  type: 'Article' | 'Video';
};

const BlogCard: React.FC<BlogCardProps> = ({ title, description, author, type }) => {
  return (
    <div className="flex flex-col gap-3 group bg-[#1A1A1A] border border-border-dark rounded-xl p-4 transition-colors hover:border-gray-500">
      <p className="text-base font-bold leading-normal text-gray-200">{title}</p>
      <p className="text-subtext-dark text-sm font-normal leading-normal">{description}</p>
      <div className="flex items-center gap-4 text-xs text-subtext-dark mt-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="material-symbols-outlined !text-sm">
            {type === 'Article' ? 'article' : 'play_circle'}
          </span>
          {type}
        </span>
        <span>by {author}</span>
      </div>
    </div>
  );
};

export default BlogCard;
