import React, {useState} from "react";
import "./Header.css";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import MicIcon from "@mui/icons-material/Mic";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { Link } from "react-router-dom";

function Header() {
  const [inputSearch, setInputSearch] = useState("");

  return (
    <div className="header">
      <div className="header_left">
        <div className="menu_icon_box">
  <MenuIcon />
</div>

        <Link to="/">
          <img
            className="header_logo"
            src="https://www.logo.wine/a/logo/YouTube/YouTube-Logo.wine.svg"
            alt=""
          />
        </Link>
      </div>

      {/* UPDATED SEARCH BAR */}
      <div className="searchbar">
      <div className="header_input">
        <input
          onChange={(e) => setInputSearch(e.target.value)}
          value={inputSearch}
          placeholder="Search"
          type="text"
          className="search_input"
        />

        <Link to={`/search/${inputSearch}`}>
        <div className="search_icon">
          <SearchIcon  /></div>
        </Link>

        
      </div>
      <div className="mic_button">
          <MicIcon className="micIcon" />
        </div>
      </div>
      <div className="header_right">
        <div className="create">
          <AddIcon className="right" />
          <div className="text">Create</div>
        </div>
        <div className="righticon">
        <NotificationsIcon/></div>
        <div className="accicon">
        <AccountCircleIcon /></div>
      </div>
    </div>
  );
}

export default Header;
