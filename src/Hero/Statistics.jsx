import React from "react";

function Statistics() {
  return (
    <>
      <dl className="grid md:w-full text-center mb-3 text-muted  grid-cols-2 gap-8 p-4 mx-auto text-heading sm:grid-cols-4 xl:grid-cols-4 sm:p-8 border-y border-gray-500/20">
        <div className="flex flex-col border-e border-gray-500/20 ">
          <dt className="mb-2 pe-3 text-4xl font-semibold font-mono tracking-tight text-heading ">
            4K/60fps
          </dt>
          <dd className="text-body">Active Users</dd>
        </div>
        <div className="flex flex-col md:border-e md:border-gray-500/20 border-0">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            46 min
          </dt>
          <dd className="text-body">Task Completed</dd>
        </div>
        <div className="flex flex-col grow border-e border-gray-500/20">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            12 km
          </dt>
          <dd className="text-body">Satisfaction</dd>
        </div>
        <div className="flex flex-col grow">
          <dt className="mb-2 text-4xl font-semibold font-mono tracking-tight text-heading">
            600 g
          </dt>
          <dd className="text-body">Satisfaction</dd>
        </div>
      </dl>
    </>
  );
}

export default Statistics;
