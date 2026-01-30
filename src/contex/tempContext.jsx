/* eslint-disable react-refresh/only-export-components */

import { useState } from "react";
import { createContext } from "react";
import { useContext } from "react";

const TempContext = createContext();

export const useTempContext = () => {
  const context = useContext(TempContext);

  return context;
};

export const TempContextProvider = ({ children }) => {
  const [books, setBooks] = useState([]);

  const providerProps = {
    books,
    setBooks,
  };
  return (
    <TempContext.Provider value={providerProps}>
      {children}
    </TempContext.Provider>
  );
};
