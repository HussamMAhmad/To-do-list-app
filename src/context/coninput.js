import { createContext, useReducer } from "react";
import Doaction from "../reducer/taskreducer";

export let Coninput = createContext([]);

const Taskprovider = ({children}) => {
    const [tasks , dispatch] = useReducer(Doaction , []);
    return(
        <Coninput.Provider value={{tasks , dispatch}}>
            {children}
        </Coninput.Provider>
    );
}

export default Taskprovider ;