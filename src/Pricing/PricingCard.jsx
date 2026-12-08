function PricingCard({ plan }) {
  const { popular, features, description, price, name } = plan;
  return (
    <>
      <div
        className={`w-full max-w-sm md:max-w-150 mx-auto p-10 bg-neutral-primary-soft hover:translate-1.5 transition-all duration-200 border ${popular ? "border-green-700 dark:border-green-500/90" : "border-default bg-white"}  rounded-2xl shadow-xs relative dark:bg-green-50/20 dark:border-green-50/20`}
      >
        {popular ? (
          <div
            className={`bg-green-800 text-green-50 absolute left-1/2 -translate-x-1/2 -top-5 rounded-3xl shadow font-medium  rounded-base text-sm px-3 py-2 whitespace-nowrap `}
          >
            <span>THE EXPLORER'S FAVORITE</span>
          </div>
        ) : (
          ""
        )}

        <h5 className=" text-2xl font-medium text-body">{name}</h5>
        <span className=" text-sm md:text-lg tracking-tight text-green-900/60 dark:text-green-100/40">
          {description}
        </span>
        <div className="flex flex-col items-baseline text-heading border-b dark:border-green-50/20 pb-10">
          <span className="text-5xl text-green-950 font-medium tracking-tight my-2 mt-5 dark:text-green-50 ">
            ${price}
          </span>
          <span className=" text-xs tracking-tight md:text-lg text-green-900/60 dark:text-green-100/40 font-stretch-90%">
            USD. One-time purchase
          </span>
        </div>
        <ul role="list" className="space-y-4 my-6">
          {features.map((feature) => (
            <li className="flex items-center" key={feature}>
              <svg
                className="w-5 h-5 shrink-0 text-fg-brand me-1.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <span className="text-body">{feature}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`w-full ${popular ? " bg-green-950 text-green-50 dark:bg-green-500/90" : " text-green-950 bg-brand dark:bg-green-50 border"}  hover:bg-brand-strong rounded-3xl shadow  hover:translate-x-2 transition-all duration-300  font-medium leading-5 text-sm px-4 py-2.5 `}
        >
          Choose {name} plan
        </button>
      </div>
    </>
  );
}

export default PricingCard;
