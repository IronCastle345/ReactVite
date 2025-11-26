import { useContext } from "react"
import { AppContext } from "../Context/Context"

export const CompB = () => {

    const { user, setUser } = useContext(AppContext);
    const { password, setPassword } = useContext(AppContext);

    return (
        <form>
            <div className="login">
                <input type="text"
                    placeholder="Usuario"
                    className="input"
                    value={user}
                    onChange={e => setUser(e.target.value)}
                />
                <input type="password"
                    placeholder="Contraseña"
                    className="input"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
            </div>
        </form>
    )
}