import Cards from "./Cards";
import { features } from "../data";

function Features() {
  return (
    <>
      <section
        id="features"
        className="bg-green-50 px-3 md:px-10 py-14 dark:bg-green-900/70"
      >
        <div>
          <h2 className="font-sans text-4xl text-green-900 font-bold mb-2 dark:text-green-100">
            ENGINEERED FOR EXCELLENCE
          </h2>
          <span className=" text-sm md:text-lg mb-7 md:my-10 text-green-900/60 dark:text-green-100/40 font-stretch-90%">
            Every detail of AERON X1 is designed to deliver an extraordinary
            flying and filming experience.
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-7">
          {features.map((feature) => (
            <Cards feature={feature} key={feature.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Features;
