import React, { useState } from "react";
import { createContext } from "react";

export const LeadDataContext = createContext();
const setDataToStorage = (data) => {
  localStorage.setItem("Leads", JSON.stringify(data));
};
const getDataFromStorage = () => {
  const tempData = localStorage.getItem("Leads");
  return tempData ? JSON.parse(tempData) : [];
};
const LeadContextProvider = ({ children }) => {
  const [leadData, setLeadData] = useState(getDataFromStorage());

  return (
    <LeadDataContext.Provider value={{ leadData, setLeadData, setDataToStorage, getDataFromStorage }}>
      {children}
    </LeadDataContext.Provider>
  );
};

export default LeadContextProvider;
