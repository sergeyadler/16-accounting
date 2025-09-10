import {useState} from "react";
import SignUp from "./SignUp.tsx";
import SignIn from "./SignIn.tsx";



const Guest = () => {
    const [isSignIn, setIsSignIn] = useState(true);


    return (
        <div>
            {isSignIn ?<SignIn/>: <SignUp/>}
            <button
            onClick={()=> setIsSignIn(prevState => !prevState)}
            >Switch to {isSignIn ? 'Sign In': 'Sign Up'}</button>
        </div>
    );
};

export default Guest;