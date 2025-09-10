import {useState} from "react";

const SignUp = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const handleClickClear = () => {
        setPassword('');
        setLogin('');
        setFirstName('');
        setLastName('');

    }
    const handleClickSignUp = () => {
        //TODO: useAppDispatch
    }
    return (
        <div>
            <label>
                First Name:
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
            </label>  <label>
                Last Name:
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
            </label>  <label>
                Login:
                <input type="text" value={login} onChange={(e) => setLogin(e.target.value)}/>
            </label>
            <label>
                Password:
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </label>

            <button onClick={handleClickSignUp}>Sign Up</button>
            <button onClick={handleClickClear}>Clear Fields</button>
        </div>
    );
};

export default SignUp;