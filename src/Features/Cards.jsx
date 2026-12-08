import { useState } from "react";
import { Spinner } from "@heroui/react";

function Cards({ feature }) {
  const { image, title, description } = feature;
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <div className="flex grow items-center bg-white/30 rounded-3xl dark:bg-green-50/20 md:p-6 border border-default rounded-base shadow-xs flex-col lg:flex-row md:max-w-full">
        {!isLoaded && (
          <div className="w-full h-50 md:h-40 md:w-50  flex items-center justify-center bg-green-100/90 rounded-2xl">
            {" "}
            <div className="flex items-center gap-4 text-2xl">
              <Spinner className="text-success" size="lg" />
            </div>
          </div>
        )}

        <img
          className={`object-cover w-full h-50 object-top rounded-base ${!isLoaded ? "hidden" : ""} md:h-40 rounded-t-2xl md:rounded-2xl md:w-50 mb-4 md:mb-0`}
          src={image}
          onLoad={(_) => {
            return setIsLoaded(true);
          }}
          alt="feature"
        />

        <div className="flex flex-col px-5 font-normal justify-between md:p-4 leading-normal">
          <h5 className="mb-2 text-2xl  font-normal tracking-tight text-heading">
            {title}
          </h5>
          <p className="mb-6 text-body">{description}</p>
        </div>
      </div>
    </>
  );
}

export default Cards;
