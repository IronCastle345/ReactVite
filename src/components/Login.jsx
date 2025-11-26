import { } from '@tanstack/react-query'
import { CompA } from './CompA'
import { CompB } from './CompB'
import { CompC } from './CompC'
import '../CSS/login.css'
import "../CSS/card.css"

export const Login = () => {

    return (
        <div className='card login'>
            <CompA />
            <CompB />
            <CompC />
        </div>
    )
}