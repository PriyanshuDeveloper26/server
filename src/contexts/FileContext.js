// import React, { createContext, useState } from "react";

// export const FileContext = createContext();

// export const FileProvider = ({ children }) => {
//   const [fileData, setFileData] = useState(null);

//   return (
//     <FileContext.Provider value={{ fileData, setFileData }}>
//       {children}
//     </FileContext.Provider>
//   );
// };

// FileContext.js
import { createContext, useState } from "react";

export const FileContext = createContext();

export const FileProvider = ({ children }) => {
  const [fileData, setFileData] = useState(null);
  const [recentUploads, setRecentUploads] = useState(
    JSON.parse(localStorage.getItem("recentUploads") || "[]")
  );

  const uploadFile = (file, data) => {
    setFileData(data);
    const updated = [{ name: file.name, date: new Date().toISOString() }, ...recentUploads].slice(0, 5);
    setRecentUploads(updated);
    localStorage.setItem("recentUploads", JSON.stringify(updated));
  };

  return (
    <FileContext.Provider value={{ fileData, uploadFile, recentUploads }}>
      {children}
    </FileContext.Provider>
  );
};
