import { motion } from "framer-motion";

const Project = () => {
  return (
    <>
      <div id="project" className="container mx-auto md:w-10/12">
        <div className="w-full flex flex-col">
          <div className="mt-25 sm:mt-30">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl font-semibold text-center sm:text-2xl lg:text-3xl"
            >
              My <span className="text-primary">Project</span>
            </motion.h1>
          </div>

          <ul className="w-full mt-5 flex flex-col gap-5 sm:flex-row">
            <li className="border-1 border-primary rounded-xl p-3">
              <img
                src="src/assets/img/calculator.png"
                alt="Calculator App"
                className="rounded-xl"
              />
              <h3 className="mt-2 text-lg font-semibold text-stone-200 lg:text-xl">
                Calculator App
              </h3>
              <p className="text-sm text-stone-400">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ducimus, quos!
              </p>
            </li>
            <li className="border-1 border-primary rounded-xl p-3">
              <img
                src="src/assets/img/portfolio.png"
                alt="Portfolio Website"
                className="rounded-xl"
              />
              <h3 className="mt-2 text-lg font-semibold text-stone-200 lg:text-xl">
                Portfolio Website
              </h3>
              <p className="text-sm text-stone-400">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ducimus, quos!
              </p>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Project;
