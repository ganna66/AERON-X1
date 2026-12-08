import React from "react";
import TestimonialsCards from "./TestimonialsCards";
import { testimonials } from "../data";

function Testimonials() {
  return (
    <>
      <section
        id="reviews"
        className="bg-green-50/60 px-3 md:px-10 py-14 dark:bg-green-800/70"
      >
        <div className="my-6">
          <h2 className="font-sans text-4xl text-green-900 font-bold mb-2 dark:text-green-100">
            LOVED BY THOSE WHO EXPLORE.
          </h2>
          <span className=" text-sm md:text-lg mb-7 md:my-10 text-green-900/60 dark:text-green-100/40 font-stretch-90%">
            Discover why creators are choosing a new perspective
          </span>
        </div>

        <div className="grid mb-8 gap-4 md:gap-y-6 md:gap-x-7 md:mb-12 lg:grid-cols-3">
          {testimonials.map((post) => (
            <TestimonialsCards post={post} key={post.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Testimonials;
