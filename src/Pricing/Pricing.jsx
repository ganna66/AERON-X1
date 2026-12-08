import React from "react";
import PricingCard from "./PricingCard";
import { plans } from "../data";

function Pricing() {
  return (
    <>
      <section
        id="pricing"
        className="bg-green-50/60 px-3 md:px-10 py-14 dark:bg-green-800/70 "
      >
        <div className="my-6 flex flex-col justify-center items-center w-full text-center">
          <span className=" text-sm font-medium tracking-widest md:text-xl mb-7 md:my-2 text-green-900/90 dark:text-green-100/40 font-stretch-90%">
            YOUR ADVENTURE. YOUR WAY.
          </span>
          <h2 className="font-sans text-4xl md:text-6xl  text-green-950 font-semibold mb-4  dark:text-green-100">
            Choose your launchpad.
          </h2>
          <span className=" text-sm tracking-tight md:text-xl mb-7 md:my-2 text-green-900/60 dark:text-green-100/40 font-stretch-90%">
            One incredible drone. Three ways to make it yours.
          </span>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:px-7 py-0 md:py-10 lg:grid-cols-3 md:gap-5">
          {plans.map((plan) => (
            <PricingCard plan={plan} key={plan.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Pricing;
