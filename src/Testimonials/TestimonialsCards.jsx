import React from "react";

function TestimonialsCards({ post }) {
  const { name, role, rating, image, quote } = post;
  return (
    <>
      <figure className="flex flex-col cursor-pointer md:hover:scale-107 hover:scale-104 transition-all duration-300 items-center justify-center p-8 text-center bg-green-700/80 shadow-lg dark:bg-green-100/20  border-default rounded-3xl ">
        <blockquote className="max-w-2xl mx-auto mb-4 text-body lg:mb-8">
          <div className="flex w-full text-2xl justify-center items-center space-x-1">
            {Array.from({ length: 5 }, (i) => i + 1).map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-fg-yellow"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill={`${rating > i ? "yellow" : "currentColor"}`}
                viewBox="0 0 24 24"
              >
                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
              </svg>
            ))}
          </div>
          <p className="mt-1.5 font-medium text-gray-100 text-xl">{quote}</p>
        </blockquote>
        <figcaption className="flex items-center justify-center">
          <img
            className="rounded-full w-9 h-9"
            src={image}
            alt="profile picture"
          />
          <div className="space-y-0.5 text-left rtl:text-right ms-2">
            <div className="text-green-100/90 text-lg text-heading font-medium mb-0.5">
              {name}
            </div>
            <div className="text-sm text-body">{role}</div>
          </div>
        </figcaption>
      </figure>
    </>
  );
}

export default TestimonialsCards;
