import { createContext, useContext, useState } from "react";

const NameContext = createContext(null);

export const NameProvider = ({ children }) => {
    const [names, setName] = useState("Sharukh Khan");
    return (
        <NameContext.Provider value={{ names, setName }}>
            {children}
        </NameContext.Provider>
    );
};

export const useName = () => useContext(NameContext);