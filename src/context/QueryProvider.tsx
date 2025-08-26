import React, { createContext, useState } from "react";

type QueryContextType = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<"marketing" | "sales">>;
};

const QueryContext = createContext<QueryContextType>({
  query: "",
  setQuery: () => {},
});

const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  const [query, setQuery] = useState<"marketing" | "sales">("marketing");

  return (
    <QueryContext.Provider value={{ query, setQuery }}>
      {children}
    </QueryContext.Provider>
  );
};

export { QueryContext, QueryProvider };
