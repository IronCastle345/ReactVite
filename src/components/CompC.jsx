import { useContext } from "react"
import { AppContext } from "../Context/Context"
import { Client } from "../models/clientModel"
import { useNavigate } from "@tanstack/react-router"

export const CompC = () => {

    const { isLogged, setLog } = useContext(AppContext)
    const { setUser } = useContext(AppContext);
    const { setPassword } = useContext(AppContext);
    const navigate = useNavigate()

    const LogIn = () => {
        navigate({ to: "/profile" })
        setLog(true)
    }

    const LogOut = () => {
        navigate({ to: "/login" })
        setLog(false)
        setUser("")
        setPassword("")
    }


    const handleSubmit = (e) => {

        e.preventDefault()

        if (isLogged) {
            LogOut()
            console.clear()
        } else {
            LogIn()
        }

        Client.logged = !isLogged
    }


    return (
        <form onSubmit={handleSubmit}>
            <button type="submit" className="buttonForm">{isLogged ? "Log Out" : "Log In"}</button>
        </form>
    )
}