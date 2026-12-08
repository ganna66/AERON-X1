import { faLongArrowAltRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Modal } from "@heroui/react";
import img from "../../public/hero.png";

function TakeFlight() {
  return (
    <>
      <section
        id="takeFlight"
        className="bg-green-50/60 px-3 md:px-10 py-5 dark:bg-green-800/70 border-t border-t-gray-50/10"
      >
        <div className="shadow bg-green-900 gap-6 w-full px-3 md:px-20 py-10 rounded-3xl flex flex-col items-center justify-center  text-green-50/90 dark:bg-green-50">
          <span className=" text-xs tracking-widest md:text-xl whitespace-nowrap dark:text-green-900/90  font-stretch-90%">
            THE WORLD IS WAITING.
          </span>
          <h4 className="font-sans text-2xl whitespace-nowrap md:text-5xl font-semibold  dark:text-green-950">
            Go find your extraordinary.
          </h4>
          <span className=" text-sm tracking-tight md:text-xl text-center dark:text-green-900/60  ">
            The best view isn't from the sidelines. Take your curiosity higher
            and turn your next adventure into a story worth sharing.
          </span>
          <Modal>
            <Button
              className={`text-green-900/80 text-lg px-5 rounded-4xl font-medium bg-green-50 p-6 flex justify-center dark:bg-green-800/80 dark:text-green-50 items-center gap-2 hover:translate-y-2 transition-all duration-300 focus:ring-0`}
              onClick={(e) => preventDefault(e)}
            >
              Take flight with AERON
              <FontAwesomeIcon icon={faLongArrowAltRight} />
            </Button>
            <Modal.Backdrop>
              <Modal.Container className="">
                <Modal.Dialog className="sm:w-full flex flex-col items-center">
                  <Modal.CloseTrigger />
                  <Modal.Header></Modal.Header>
                  <Modal.Body>
                    <div className="flex flex-col items-start gap-1">
                      <img src={img} alt="modal eg" className="rounded-2xl" />
                      <span className="font-sans mt-3 text-2xl whitespace-nowrap md:text-2xl font-semibold text-green-950 dark:text-green-100">
                        Ready to explore?
                      </span>
                      <span className=" text-sm md:text-xl text-start text-green-950/90 dark:text-green-300/40  ">
                        Find the perfect AERON drone for your next journey.
                      </span>
                    </div>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button
                      className="w-full bg-green-800 md:p-6 focus:border-0"
                      slot="close"
                    >
                      Explore the collection now
                    </Button>
                  </Modal.Footer>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>
        </div>
      </section>
    </>
  );
}

export default TakeFlight;
