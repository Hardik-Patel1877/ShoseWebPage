import React from 'react'
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  return (
    <header className="w-full border-b">
    
      <div className="bg-black text-white text-center text-sm py-2">
        FREE SHIPPING ON ALL INTERNATIONAL ORDERS OVER $35
      </div>

      <div className="flex items-center justify-between px-4 md:px-10 py-4">
        
        <h1 className="text-2xl font-bold">QUENX.</h1>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Shop All</a>
          <a href="#">Best Sellers</a>
          <a href="#">Active QX</a>
          <a href="#">Artisanal</a>
          <a href="#">Kids</a>
          <a href="#">About Us</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center border px-3 py-1 rounded-full">
            <SearchIcon fontSize="small" />
            <input
              type="text"
              placeholder="Search"
              className="outline-none text-sm ml-2 w-20"
            />
          </div>

          <FavoriteBorderIcon />
          <ShoppingBagOutlinedIcon />

          <MenuIcon className="md:hidden" />
        </div>
      </div>
    </header>
  );
};

export default Header;

