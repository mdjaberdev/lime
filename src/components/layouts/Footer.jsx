import { Link } from "react-router-dom";
import { FaTwitter, FaFacebook, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import footerLogo from "/src/assets/footerLogo.png";

const Footer = () => {
  return (
    <footer className="bg-black pt-12 pb-6 lg:pt-16">
      <Container>
        {/* Top Footer */}
        <Flex className="flex-col items-center justify-center gap-10 md:flex-row md:flex-wrap md:items-start lg:flex-nowrap lg:justify-between lg:gap-0">
          {/* Logo */}
          <div className="text-center lg:text-left">
            <Link to="/">
              <Images srcImg={footerLogo} className="mx-auto lg:mx-0" />
            </Link>
          </div>

          {/* Join Us */}
          <div className="text-center md:text-left">
            <h4 className="font-poppins mt-4 text-[20px] text-white">
              Join Us
            </h4>

            <ul className="font-poppins mt-6 text-sm text-[#939292] lg:mt-8">
              <li className="pb-4">
                <Link to="/why-Lime" className="transition hover:text-white">
                  Careers
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/blog" className="transition hover:text-white">
                  Lime Times Blog
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/about-Us" className="transition hover:text-white">
                  Press
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/advertise" className="transition hover:text-white">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="text-center md:text-left">
            <h4 className="font-poppins mt-4 text-[20px] text-white">About</h4>

            <ul className="font-poppins mt-6 text-sm text-[#939292] lg:mt-8">
              <li className="pb-4">
                <Link to="/about-Us" className="transition hover:text-white">
                  Community
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/vehicles" className="transition hover:text-white">
                  E-Bike
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/vehicles" className="transition hover:text-white">
                  E-Scooter
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/why-Lime" className="transition hover:text-white">
                  Sustainability
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/vehicles" className="transition hover:text-white">
                  Innovation
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/help" className="transition hover:text-white">
                  Safety
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="text-center md:text-left">
            <h4 className="font-poppins mt-4 text-[20px] text-white">
              Programs
            </h4>

            <ul className="font-poppins mt-6 text-sm text-[#939292] lg:mt-8">
              <li className="pb-4">
                <Link to="/advertise" className="transition hover:text-white">
                  Advertise
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/why-Lime" className="transition hover:text-white">
                  Lime Access
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/why-Lime" className="transition hover:text-white">
                  Lime Hero
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/help" className="transition hover:text-white">
                  Lime Assist
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/help" className="transition hover:text-white">
                  Insurance
                </Link>
              </li>
              <li className="pb-4">
                <Link to="/locations" className="transition hover:text-white">
                  Our Cities
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="text-center md:text-left">
            <ul className="font-poppins mt-6 text-sm text-[#939292]">
              <li className="pb-5">
                <Link to="/locations" className="transition hover:text-white">
                  Find Location
                </Link>
              </li>
              <li className="pb-5">
                <Link to="/help" className="transition hover:text-white">
                  Get Help
                </Link>
              </li>
              <li>
                <Link to="/about-Us" className="transition hover:text-white">
                  Sitemap
                </Link>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter className="rounded-full bg-white p-2 text-4xl text-black transition hover:bg-[#00DD00]" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook className="rounded-full bg-white p-2 text-4xl text-black transition hover:bg-[#00DD00]" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="rounded-full bg-white p-2 text-4xl text-black transition hover:bg-[#00DD00]" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube className="rounded-full bg-white p-2 text-4xl text-black transition hover:bg-[#00DD00]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="rounded-full bg-white p-2 text-4xl text-black transition hover:bg-[#00DD00]" />
              </a>
            </div>
          </div>
        </Flex>

        {/* Bottom Footer */}
        <Flex className="mt-16 flex-col items-center justify-center gap-6 lg:mt-[200px] lg:flex-row lg:justify-between">
          <h4 className="text-center text-white">© 2026 Lime</h4>

          <ul className="flex flex-wrap justify-center gap-3 text-center text-sm text-white underline lg:justify-start lg:gap-x-5">
            <li>User Agreement</li>
            <li>Privacy Notice</li>
            <li>Data Request</li>
            <li>Research</li>
            <li>Legal Bases</li>
            <li>My Information</li>
            <li>Imprint</li>
          </ul>
        </Flex>
      </Container>
    </footer>
  );
};

export default Footer;
