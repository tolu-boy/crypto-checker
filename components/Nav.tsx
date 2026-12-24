import type { MenuProps } from "antd";
import { Menu } from "antd";
import React, { useState } from "react";
import Link from "next/link";

const items: MenuProps["items"] = [
  {
    label: "Tolu Crypto",
    key: "logo",
  },

  {
    label: (
      <Link legacyBehavior href="/">
        <a>Cryptocurrencies</a>
      </Link>
    ),
    key: "crypto",
  },

  {
    label: (
      <Link legacyBehavior href="/nft">
        <a>NFT</a>
      </Link>
    ),
    key: "nft",
  },

  {
    label: (
      <a
        href="https://www.linkedin.com/in/tolu-alonge-89ab4517a/"
        target="_blank"
        rel="noopener noreferrer"
      >
        linkedin
      </a>
    ),
    key: "Linkedin",
  },

  {
    label: "Products",
    key: "products",
  },
];

const Nav: React.FC = () => {
  return (
    <div className="pt-1">
      <Menu mode="horizontal" items={items} />
    </div>
  );
};

export default Nav;
