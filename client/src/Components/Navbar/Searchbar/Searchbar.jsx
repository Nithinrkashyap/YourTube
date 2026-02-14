import React, { useState } from "react";
import "./Searchbar.css";
import { BsMicFill } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import Searchlist from "./Searchlist";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const Searchbar = () => {
  const [Searchquery, setSearchquery] = useState("");
  const [searchlist, setsearchlist] = useState(false);
  //const Tiltlearray = [
  //   "video1",
  //   "video2",
  //   "animation",
  //   "entertainment",
  //   "movies",
  // ].filter((q) => q.toUpperCase().includes(Searchquery.toUpperCase()));
  const Tiltlearray = useSelector((state) => state?.videoreducer)
    ?.data?.filter((q) =>
      q?.videotitle.toUpperCase().includes(Searchquery?.toUpperCase())
    )
    .map((m) => m?.videotitle);

  return (
    <>
      <div className="SearchBar_Container">
        <div className="SearchBar_Container2">
          <div className="search_div">
            {/* what ever we search it will show different recommended videos */}
            <input
              type="text"
              className="iBox_SearchBar"
              placeholder="Search"
              onChange={(e) => setSearchquery(e.target.value)}
              value={Searchquery}
              onClick={() => setsearchlist(true)}
            />
            <Link to={`/search/${Searchquery}`}>
              <FaSearch className="searchIcon_SearchBar" />
            </Link>
            <BsMicFill className="Mic_SearchBar" />
            {/* if serachquery and searchlist exists then list all the searches */}
            {Searchquery && searchlist && (
              <Searchlist
                setSearchquery={setSearchquery}
                Tiltlearray={Tiltlearray}
              />
            )}
            <Searchlist />
          </div>
        </div>
      </div>
    </>
  );
};

export default Searchbar;
