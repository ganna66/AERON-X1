import heroPng from "../../public/hero.png";
import { Button, Chip } from "@heroui/react";
import Statistics from "./Statistics";
function Hero() {
  return (
    <>
      <section className="min-h-screen  bg-blue-60 flex flex-col  justify-start items-start bg-green-50 dark:bg-green-900/70">
        <div className="h-110 md:h-160 w-full md:w-full overflow-hidden mask-b-from-80% mask-b-to-100% relative">
          <img
            src={heroPng}
            alt="AERON-DRONE"
            className="w-full h-full object-cover object-center "
          />
        </div>
        <div className="absolute top-73 md:top-97 px-6 md:px-18 flex flex-col items-start justify-center gap-2">
          <Chip className="text-green-900 dark:text-green-100 dark:bg-green-800/30">
            THE FUTURE OF AERIAL IMAGING
          </Chip>
          <h1 className="leading-13 text-5xl/12 md:text-8xl md:leading-24 font-extrabold font-lora">
            <span className="text-green-950 dark:text-green-750/50">A new</span>
            <br />
            <span className="text-green-950 dark:text-green-750/50">
              perspective.
            </span>
          </h1>
        </div>
        <div className="px-6 md:px-18">
          <h1 className="text-green-900/90 flex flex-col xl:flex-row md:gap-7 dark:text-green-100 leading-13 text-5xl/12 md:text-8xl md:leading-24 font-extrabold font-lora">
            <span className="text-green-900/90 dark:text-green-100  ">
              A world
            </span>
            <span className="text-green-900/90 dark:text-green-100">
              {" "}
              without{" "}
            </span>
            <span className="text-green-900/90 dark:text-green-100">
              {" "}
              limits.{" "}
            </span>
          </h1>
          <div className="flex gap-3">
            <a href="#features">
              <Button className="bg-green-950 py-6 text-green-100 text-sm md:text-lg my-5 dark:bg-green-800/90 hover:translate-y-1 transition-all duration-300">
                Explore the Drone
              </Button>
            </a>
            <a href="#reviews">
              <Button className="bg-white py-6 text-green-950 text-sm md:text-lg my-5 dark:bg-green-100/60 hover:translate-y-1 transition-all duration-300">
                Reviews
              </Button>
            </a>
          </div>
          <p className=" text-xl mb-7 md:my-10 text-green-900/60 dark:text-green-100/40 font-stretch-90%">
            Meet AERON X1, the next generation of intelligent aerial
            photography. Experience breathtaking 8K visuals, intelligent flight
            control, and precision engineering designed to take your creativity
            further.
          </p>
        </div>
        <Statistics />
      </section>
    </>
  );
}

export default Hero;
