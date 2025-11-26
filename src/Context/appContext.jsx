import { AppContext } from "./Context";
import { useEffect, useState } from "react";

export const AppContextProvider = ({ children }) => {

    const [datoRandom, setDatoRandom] = useState(0);
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    })
    const [password, setPassword] = useState("")
    const [isLogged, setLog] = useState(false)

    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(user))
    }, [user]);

    return (
        <AppContext.Provider value={{ datoRandom, setDatoRandom, user, setUser, isLogged, setLog, password, setPassword }}>
            {children}
        </AppContext.Provider>
    )
}