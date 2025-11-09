import { useState } from "preact/hooks";
import "./Login.css"
import { TextInput } from "./TextInput";
import { chatService } from "./ChatService";
import { IconButton } from "./IconButton";



export function Login()
{

let [ email, setEmail ] = useState( "" );
let [ password, setPwd ] = useState( "" );
let [ displayName, setDisplayName ] = useState( "" );
let [ register, setRegister ] = useState( false );


return <div class="Login ">
            <span class="logo material-symbols-outlined" onClick={ () => document.documentElement.classList.toggle("theme-dark")}>
                forum
            </span>
            
            <TextInput type="email" placeholder="Email (someone@example.com)" value={ email } onChange={
            setEmail } autofocus={ true } />
            
            <TextInput type="password" placeholder="Password" value={ password } onChange={
            setPwd } autofocus={ true } />
            
            { register && <TextInput type="text" placeholder="Display Name (Agent Smith)" value={ displayName }
            onChange={ setDisplayName } autofocus={true} /> }
            

            { register ?
                <IconButton icon="person_add" text="Register" onClick={ e => chatService.send( { type: "register", email, password, displayName, staySignedIn: true } )}/>
                :
                <IconButton icon="login" text="Login" onClick={e => chatService.send( { type: "login", email, password, staySignedIn: true } )}/> 
            }

            <p>{ register ? "Switch back to " : "Have no account yet? Go and " }
                <a href="" onClick={ e =>
                {
                e.preventDefault();
                setRegister( !register );
                } }>
                { register ? "Login" : "Register" }
                </a>
            </p>
        </div>
}