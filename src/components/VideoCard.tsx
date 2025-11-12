import React from 'react';

type VideoCardProps = {
  thumbnailUrl: string;
  title: string;
  description: string;
  tag: string;
  duration: string;
  publishedAt: string;
};

const VideoCard: React.FC<VideoCardProps> = ({
  thumbnailUrl,
  title,
  description,
  tag,
  duration,
  publishedAt,
}) => {
  return (
    <div className="flex flex-col gap-4 group cursor-pointer bg-gray-900 rounded-lg p-4 transition-colors hover:bg-gray-800">
      <div className="relative overflow-hidden rounded-md">
        <img
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
          alt={title}
          src={thumbnailUrl}
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="material-symbols-outlined text-white text-5xl">play_circle</span>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded">
          {duration}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="text-sm text-gray-400 line-clamp-2">{description}</p>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
        <span className="font-medium">#{tag}</span>
        <span>·</span>
        <span>{publishedAt}</span>
      </div>
    </div>
  );
};

export default VideoCard;
