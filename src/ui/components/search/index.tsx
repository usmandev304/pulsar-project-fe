"use client";
import React, { useState, useMemo } from "react";
import {
  SearchbarContainer,
  SearchInput,
  ArticleList,
  ArticleItem,
  HighlightedText,
  Heading,
} from "./styled";
import { ipAddresses } from "../../../constants/data/ipData";

const highlightText = (text: string, keyword: string) => {
  if (!keyword) return text;

  const regex = new RegExp(`(${keyword})`, "gi");
  return text
    .split(regex)
    .map((part, index) =>
      regex.test(part) ? (
        <HighlightedText key={index}>{part}</HighlightedText>
      ) : (
        part
      )
    );
};

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIPs = useMemo(() => {
    return ipAddresses.filter((ip) =>
      ip.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <SearchbarContainer>
      <Heading>IP Address Search</Heading>
      <SearchInput
        type="text"
        placeholder="Search IP addresses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ArticleList>
        {filteredIPs.map((ip, index) => (
          <ArticleItem key={index}>{highlightText(ip, searchTerm)}</ArticleItem>
        ))}
      </ArticleList>
    </SearchbarContainer>
  );
};

export default SearchBar;
