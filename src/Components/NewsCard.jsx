import React from "react";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";
import { MdBookmarkBorder } from "react-icons/md";

const NewsCard = ({ news }) => {
  const { title, thumbnail_url, details, rating, total_view, author, tags } =
    news;

  const formattedDate = new Date(news.author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-md  mb-5">
      {/* Author + Share */}
      <div className="bg-base-200 flex justify-between items-center p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm flex">
          <MdBookmarkBorder size={24}></MdBookmarkBorder>
          <FaShareAlt className="text-gray-500" size={15} />
        </button>
      </div>

      {/* Title */}
      <div className="px-4">
        <h3 className="font-bold text-lg leading-snug mb-3 hover:text-primary transition">
          {title}
        </h3>
      </div>

      {/* Image */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-56 object-cover rounded-lg"
        />
      </figure>

      {/* Description */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-600">
          {details.length > 200 ? (
            <>
              {details.slice(0, 200)}...
              <span className="text-primary font-medium cursor-pointer">
                Read More
              </span>
            </>
          ) : (
            details
          )}
        </p>

        {/* Tags */}
        <p className="text-xs text-gray-400 mt-2">
          Tags: {tags.map((t) => `#${t}`).join(", ")}
        </p>
      </div>

      {/* Footer */}
      <div className="border-t border-base-200 flex justify-between items-center px-4 py-3">
        <div className="flex items-center gap-1 text-warning">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.round(rating.number) ? "text-warning" : "text-gray-300"
              }
            />
          ))}
          <span className="ml-1 text-sm font-medium text-gray-600">
            {rating.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
