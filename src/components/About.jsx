import { motion } from "framer-motion";
import gambar1 from "../assets/img/gambar1.svg";

import html from "../assets/img/html.svg";
import css from "../assets/img/css.svg";
import javascript from "../assets/img/javascript.svg";
import react from "../assets/img/react.svg";
import tailwind from "../assets/img/tailwind.svg";
import php from "../assets/img/php.svg";
import mysql from "../assets/img/mysql.svg";

const About = () => {
  const Skills = [
    { link: html, alt: "HTML" },
    { link: css, alt: "CSS" },
    { link: javascript, alt: "Javascript" },
    { link: react, alt: "React" },
    { link: tailwind, alt: "Tailwind" },
    { link: php, alt: "PHP" },
    { link: mysql, alt: "Mysql" },
  ];
  return (
    <>
      <div id="about" className="container mx-auto">
        <div className="w-full flex flex-col justify-center">
          <div className="mt-25 sm:mt-30">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xl font-semibold text-center sm:text-2xl lg:text-3xl"
            >
              <span className="text-primary">About</span> Me
            </motion.h1>
          </div>

          <div className="w-full mt-5 flex flex-col sm:flex-row-reverse sm:justify-between">
            <div className="flex items-center sm:w-2/3">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-stone-400 text-sm/6 lg:text-lg"
              >
                <p>
                  Helloo, welcome to my personal website. My name is Sidiq
                  Zainurohim, i'm an Information System student at Pamulang
                  University.
                </p>
                <p className="mt-3">
                  I am a Frontend Web Developer, building a websites and web
                  application. Check out some of my work in the project section.
                </p>
                <p className="mt-3">
                  I am open to job opportunities where I can contribute, learn
                  and grow. If you have a good opportunities that matches my
                  skills then don't hesitate to contact me.
                </p>
              </motion.div>
            </div>
            <div className="flex justify-center">
              <motion.img
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                src={gambar1}
                alt="gambar1"
                className="w-70 sm:-translate-x-5 lg:w-90"
              />
            </div>
          </div>

          <div className="w-full mx-auto mt-5 border border-primary rounded-md overflow-hidden sm:mt-8 lg:w-2/3">
            <ul className="flex w-max h-25 items-center justify-center gap-3 animate-marquee sm:h-33">
              {Skills.map((skill) => (
                <li className="flex justify-center items-center w-20 h-20 border border-primary rounded-md sm:w-25 sm:h-25">
                  <img
                    src={skill.link}
                    alt={skill.alt}
                    className="w-15 sm:w-20"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
