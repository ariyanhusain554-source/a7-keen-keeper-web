import Image from "next/image";
import React from "react";
import Navlink from "./Navlink";

import smollLogo from "@/assets/logo.png";
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { RiTimeLine } from "react-icons/ri";
import { ImStatsDots } from "react-icons/im";

const Navbar = () => {
  const navItems = [
    {
      path: "/",
      text: "Home",
      icon: "FaHome",
    },
    {
      path: "/timeline",
      text: "Timeline",
      icon: "RiTimeLine",
    },
    {
      path: "/stats",
      text: "Stats",
      icon: "ImStatsDots",
    },
  ];

  return (
    <nav className=" shadow">
      <div className="flex justify-between gap-4 items-center  py-2 container mx-auto">
        <Image src={smollLogo} alt="navbar logo" width={200} height={150} />

        <ul className="flex justify-between gap-4 items-center">
          {navItems.map((item, index) => (
            <Navlink key={index} href={item.path} className="">
              {item.icon === "FaHome" && <FaHome />}
              {item.icon === "RiTimeLine" && <RiTimeLine />}
              {item.icon === "ImStatsDots" && <ImStatsDots />}
              {item.text}
            </Navlink>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
