import { motion } from "framer-motion";
import profile from "../assets/img/fotoProfilUpdate.jpeg";

const Hero = () => {
  let SosmedLink = [
    {
      link: "https://www.linkedin.com/in/sidiq-zainurohim-989b7233a",
      icon: <i className="fab fa-linkedin-in"></i>,
    },
    {
      link: "https://github.com/sidiqzainurohim",
      icon: <i className="fab fa-github"></i>,
    },
    {
      link: "https://www.tiktok.com/@szxzszz?_t=ZS-8uEqC6VTis9&_r=1",
      icon: <i className="fab fa-tiktok"></i>,
    },
    {
      link: "https://www.instagram.com/szxzszz_?igsh=MXEzOGdkb2F1cTJpbg==",
      icon: <i className="fab fa-instagram"></i>,
    },
  ];

  return (
    <>
      <div className="container mt-35 sm:mt-60">
        <div className="w-full sm:flex justify-between items-center">
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="w-full lg:flex lg:flex-col lg:gap-1.5"
            >
              <h1 className="text-xl text-center sm:text-left font-bold md:text-2xl lg:text-4xl">
                Hi there, I'm Sidiq Zainurohim
              </h1>
              <h1 className="text-md text-center sm:text-left font-semibold text-primary md:text-xl lg:text-2xl">
                Frontend Web Developer
              </h1>
              <p className="text-md text-center sm:text-left text-stone-200 md:text-lg lg:text-2xl">
                Welcome to my portfolio website!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="container mt-3 md:mt-4 lg:mt-6"
            >
              <ul className="flex justify-center sm:justify-normal gap-2 lg:gap-4">
                {SosmedLink.map((Links) => (
                  <li className="border border-stone-500 w-8 h-8 flex justify-center items-center rounded-full cursor-pointer hover:border-primary group lg:w-10 lg:h-10">
                    <a
                      href={Links.link}
                      target="_blank"
                      className="text-base lg:text-xl flex justify-center items-center rounded-full cursor-pointer hover:border-primary group-hover:text-primary"
                    >
                      {Links.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex justify-center items-center mt-12 sm:mt-0"
          >
            <div className="relative w-65 h-65 rounded-full border border-primary sm:w-52 sm:h-52 md:w-65 md:h-65 lg:w-85 lg:h-85">
              <motion.img
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 2, delay: 1.5 }}
                src={profile}
                alt="Foto Profil"
                className="w-full h-full object-cover rounded-full p-2"
              />
              <div className="absolute inset-0 bg-transparent shadow-[0_0_5px_1px] shadow-primary rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Hero;
