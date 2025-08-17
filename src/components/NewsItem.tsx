 import React from "react";

interface NewsItemProps {
  title: string;
  description: string;
  imageUrl?: string;
  newsUrl: string;
  author?: string;
  date: string;
  source: string;
}

const NewsItem: React.FC<NewsItemProps> = ({
  title,
  description,
  imageUrl,
  newsUrl,
  author,
  date,
  source
}) => {
  return (
    <div className="my-3">
      <div className="h-full rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
        <div className="relative">
          <img
            src={
              !imageUrl
                ? "https://images.wsj.net/im-98030635/social"
                : imageUrl
            }
            alt={title}
            className="w-full h-52 object-cover"
          />
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
            {source}
          </span>
        </div>

        <div className="flex flex-col p-4">
          <h5 className="text-lg font-semibold mb-2 leading-snug min-h-[3em]">
            {title}
          </h5>

          <p className="text-gray-600 text-sm mb-3 flex-grow">
            {description.slice(0, 200) + "..."}
          </p>

          <p className="text-gray-500 text-xs mb-4">
            By {author || "Unknown"} on { new Date(date).toUTCString()}
          </p>

          <a
            href={newsUrl}
            rel="noopener noreferrer"
            target="_blank"
            className="bg-gray-900 text-white px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 hover:bg-red-600 hover:-translate-y-0.5"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;
