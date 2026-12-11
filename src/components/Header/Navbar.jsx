import React, { useState } from "react";

const Navbar = () => {
  let Links = [
    { name: "Home", link: "#" },
    { name: "About", link: "#about" },
    { name: "Project", link: "#project" },
    { name: "Contact", link: "#contact" },
  ];

  let [open, setOpen] = useState(false);

  return (
    <div className="w-full fixed shadow-md top-0 left-0 z-50">
      <div className="py-4 px-6 bg-secondary/70 backdrop-blur-md border-b border-primary flex justify-between sm:px-15 lg:px-30">
        <div className="font-bold text-md italic md:text-xl lg:text-2xl">
          sidiq<span className="text-primary">zainurohim</span>.
        </div>

        <ul
          className={`${
            open ? "top-18 bg-secondary/90" : "top-[-490px]"
          } absolute right-3 p-2 text-center w-50 z-[-1] rounded-lg shadow shadow-primary transition-all duration-500 ease-in md:static md:flex md:w-auto md:z-auto md:p-0 md:gap-9 md:shadow-none`}
        >
          {Links.map((navList) => (
            <li key={navList.name} className="my-2 md:mt-0 md:text-lg">
              <a href={navList.link} className="text-base hover:text-primary">
                {navList.name}
              </a>
            </li>
          ))}
        </ul>

        <div
          onClick={() => setOpen(!open)}
          className="absolute flex items-center text-xl ml-2 cursor-pointer right-4 top-5 gap-1 hover:text-primary md:hidden"
        >
          <ion-icon name={open ? "close" : "menu"}></ion-icon>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
