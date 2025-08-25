import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState } from "react";
//for type1
// user enter the text in the input bar
//so now , we want to trigger a function call whenever the query changes , so use a useEffect , with query as the dependency
//inside the function , return the files based on the serach
//how would you do that?
//in the getFiles() function we have suport for serachText ,
//so we can call the function with serachText as the query
//render the files based on length or true/false condition in the form of list

//we can use a debounce library , so now the getfiles   will take the debounce value as the serachQuery and the useEffect will depend on the debounce value

//we need Input form and some state variables first
const Search = () => {
  const [query, Setquery] = useState("");
  import searchIcon from "../public/";
  return (
    <div className="serach">
      <div>
        <Image />
        <Input
          value={query}
          placeholder="search here"
          className="search-input"
          onChange={(e) => Setquery(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
