import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import logo from "/src/assets/logo.png";
import langues from "/src/assets/langues.png";
import Button from "../Button";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (menuOpen) {
      setMenuOpen(false);
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const banner = document.getElementById("banner");
      if (banner) {
        const bannerBottom = banner.getBoundingClientRect().bottom;
        setIsScrolled(bannerBottom <= 80);
      } else {
        setIsScrolled(window.scrollY > 80);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return (
    <div
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-[#1E1E1E] py-4 shadow-lg"
          : "bg-transparent pt-4 lg:pt-10"
      }`}
    >
      <Container>
        <Flex className="items-center justify-between">
          <div className="flex items-center gap-x-4 lg:gap-x-6">
            <Link to="/">
              <Images srcImg={logo} />
            </Link>
            <button type="button" aria-label="Language">
              <Images srcImg={langues} />
            </button>
          </div>

          <div className="ml-80 hidden lg:block">
            <ul className="font-poppins flex gap-x-6 text-sm text-white">
              <li>
                <Link to="/about-Us">About Us</Link>
              </li>
              <li>
                <Link to="/why-Lime">Why Lime</Link>
              </li>
              <li>
                <Link to="/vehicles">Vehicles</Link>
              </li>
              <li>
                <Link to="/locations">Locations</Link>
              </li>
              <li>
                <Link to="/advertise">Advertise</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/help">Help</Link>
              </li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <Button className="cursor-pointer" btnText="Download App" />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-4xl text-white lg:hidden"
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>
        </Flex>

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            menuOpen ? "mt-5 max-h-[500px]" : "max-h-0"
          }`}
        >
          <div className="rounded-xl bg-black/90 p-6 backdrop-blur-md">
            <ul className="font-poppins flex flex-col gap-5 text-center text-white">
              <li>
                <Link to="/about-Us">About Us</Link>
              </li>
              <li>
                <Link to="/why-Lime">Why Lime</Link>
              </li>
              <li>
                <Link to="/vehicles">Vehicles</Link>
              </li>
              <li>
                <Link to="/locations">Locations</Link>
              </li>
              <li>
                <Link to="/advertise">Advertise</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/help">Help</Link>
              </li>
            </ul>

            <div className="mt-6">
              <Button
                className="mx-auto w-40 cursor-pointer text-center"
                btnText="Download App"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Header;
