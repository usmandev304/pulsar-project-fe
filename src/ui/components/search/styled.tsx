import styled from "styled-components";
import { Padding, Space, BorderRadius } from "../../../constants/size";
import { Color } from "../../../constants/color";

export const SearchbarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${Space.s};
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`;

export const SearchInput = styled.input`
  padding: ${Padding.s};
  border: 2px solid ${Color.$neutral_border};
  border-radius: ${BorderRadius.xxl};
  font-size: 16px;
  outline: none;
  background-color: #000; /* Always black */
  color: white;
  transition: all 0.3s ease;

  &::placeholder {
    color: #bbb;
  }

  &:focus {
    border-color: ${Color.$brand_600};
    background-color: #000; /* Keep black even on focus */
    box-shadow: 0 0 0 2px ${Color.$brand_100};
  }

  /* Prevent browser autofill from turning background white */
  &:-webkit-autofill {
    -webkit-box-shadow: 0 0 0px 1000px #000 inset;
    -webkit-text-fill-color: white;
  }
`;

export const ArticleList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${Space.s};
  list-style: none;
  padding: 0;
`;

export const ArticleItem = styled.li`
  padding: ${Padding.s};
  border-radius: ${BorderRadius.sb};
  background-color: #000;
  color: white;
  font-size: 16px;
`;

export const HighlightedText = styled.span`
  background-color: ${Color.$brand_100};
  color: ${Color.$brand_600};
  font-weight: bold;
  padding: 2px 4px;
  border-radius: 4px;
`;

export const Heading = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-align: center;
  margin-bottom: ${Space.s};
`;
