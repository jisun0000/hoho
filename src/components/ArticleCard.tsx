import React from 'react';

type ArticleCardProps = {
  imageUrl: string;
  title: string;
  author: string;
  publishedAt: string;
  isVideo?: boolean;
};

const ArticleCard: React.FC<ArticleCardProps> = ({
  imageUrl,
  title,
  author,
  publishedAt,
  isVideo = false,
}) => {
  return (
    <article className="flex flex-col gap-4 group rounded-lg border border-neutral-800 p-4 transition-colors hover:bg-neutral-900">
      <a className="block overflow-hidden rounded-md relative" href="#">
        <div
          className="bg-center bg-no-repeat aspect-video bg-cover transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundImage: `url("${imageUrl}")` }}
        ></div>
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-white text-5xl">play_circle</span>
          </div>
        )}
      </a>
      <div className="flex flex-col gap-3">
        <h3 className="text-base font-semibold leading-snug text-white">
          <a href="#">{title}</a>
        </h3>
        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span>{author}</span>
          <span>·</span>
          <span>{publishedAt}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
