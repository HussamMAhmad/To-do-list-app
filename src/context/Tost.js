import { createContext } from "react";
import { useState } from "react";
import Pops from "../PopS";

export const Tostshow = createContext({});

export const TostProvider = ({ children }) => {
  const [tost, settost] = useState(false);
  const [det, setdet] = useState("");

  function showTost(m) {
    setdet(m);
    settost(true);
    setTimeout(() => {
      settost(false);
    }, 2000);
  }

  return (
    <Tostshow.Provider value={showTost}>
      <Pops ch={tost} title={det} />
      {children}
    </Tostshow.Provider>
  );
};
