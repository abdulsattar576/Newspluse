 "use client";
import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
import Spin from "./Spin";
import InfiniteScroll from "react-infinite-scroll-component";

interface Article {
  title: string;
  description: string;
  urlToImage?: string;
  url: string;
  author?: string;
  publishedAt: string;
  source: { name: string };
}

interface NewsProps {
  country?: string;
  pageSize?: number;
  category?: string;
}

const News: React.FC<NewsProps> = ({
  country = "us",
  pageSize = 20,
  category = "general",
}) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollLoading, setScrollLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchNews = async (pageNumber: number) => {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setScrollLoading(true);
    }

    const res = await fetch(
      `/api/news?country=${country}&category=${category}&page=${pageNumber}&pageSize=${pageSize}`
    );
    const parsedData = await res.json();

    setArticles((prev) =>
      pageNumber === 1 ? parsedData.articles : prev.concat(parsedData.articles)
    );
    setTotalResults(parsedData.totalResults);

    setLoading(false);
    setScrollLoading(false);

    document.title = `Daily Drift - ${category.charAt(0).toUpperCase() + category.slice(1)} Headlines`;
  };

  useEffect(() => {
    fetchNews(1); // reset when category changes
    setPage(1);
  }, [category, country,pageSize]);

  const fetchMoreData = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchNews(nextPage);
  };

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-center text-3xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-500">
        Daily Drift - Top {category.charAt(0).toUpperCase() + category.slice(1)} Headlines
      </h1>

      {loading && <Spin />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={scrollLoading && <Spin />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {articles.map((element, index) => (
            <NewsItem
              key={index}
              title={element.title || ""}
              description={element.description || ""}
              imageUrl={element.urlToImage}
              newsUrl={element.url}
              author={element.author}
              date={element.publishedAt}
              source={element.source.name}
            />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default News;
