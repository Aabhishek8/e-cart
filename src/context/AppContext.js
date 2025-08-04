import React, { createContext, useState } from "react";

// Create Context
export const AppContext = createContext();

// Create the Provider
export const AppProvider = ({ children }) => {
  const [filteredData, setFilteredData] = useState([]);
  const [products, setProducts] = useState([]);

  return (
    <AppContext.Provider value={{ filteredData, setFilteredData, products, setProducts }}>
      {children}
    </AppContext.Provider>
  );
};
export default AppContext;