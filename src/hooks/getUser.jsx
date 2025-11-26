import { AppContext } from "../Context/Context"
import { useContext } from "react"

export const GetUser = () => {
    const { user } = useContext(AppContext)

    return (user)
}
