const Footer = () => {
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

  let Links = [
    { name: "Home", link: "#" },
    { name: "About", link: "#about" },
    { name: "Project", link: "#project" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      <div className="w-full mt-15 bg-stone-950 p-10">
        <ul className="flex justify-center gap-3 lg:gap-13">
          {SosmedLink.map((Link) => (
            <li className="border border-primary w-8 h-8 flex justify-center items-center rounded-full cursor-pointer hover:bg-primary group md:w-9 md:h-9 lg:w-10 lg:h-10">
              <a
                href={Link.link}
                target="_blank"
                className="text-md text-primary md:text-lg lg:text-2xl group-hover:text-secondary"
              >
                {Link.icon}
              </a>
            </li>
          ))}
        </ul>

        <ul className="flex justify-center mt-3 gap-3 lg:mt-5 lg:gap-13">
          {Links.map((links) => (
            <li>
              <a href={links.link} className="hover:text-primary">
                {links.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Footer;
