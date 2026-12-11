import { motion } from "framer-motion";

const Contact = () => {
  return (
    <>
      <div id="contact" className="container mx-auto lg:w-2/3">
        <div className="w-full flex flex-col">
          <div className="mb-7 text-center mt-25 sm:mt-30">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl font-semibold sm:text-2xl lg:text-3xl"
            >
              <span className="text-primary">Contact </span>Me
            </motion.h1>
            <p className="mt-1 text-stone-400 text-sm lg:text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur,
              assumenda.
            </p>
          </div>

          <form>
            <div className="text-base lg:text-lg">
              <div>
                <label htmlFor="name" className="text-primary font-semibold">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full p-2 mt-1 rounded border bg-transparent focus:outline-none focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="mt-3">
                <label htmlFor="email" className="text-primary font-semibold">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-2 mt-1 rounded border bg-transparent focus:outline-none focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="mt-3">
                <label htmlFor="message" className="text-primary font-semibold">
                  Message
                </label>
                <textarea
                  type="text"
                  id="message"
                  className="w-full p-2 mt-1 h-40 rounded border bg-transparent focus:outline-none focus:ring-primary focus:border-primary"
                ></textarea>
              </div>

              <div
                className="w-full mx-auto p-2 mt-3 text-lg text-secondary font-bold text-center bg-primary rounded hover:opacity-65"
              >
                <button>Send</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
