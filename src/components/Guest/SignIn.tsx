import {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {loginUser} from "../../features/api/accountApi.ts";
import {useNavigate} from "react-router";


const SignIn = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const user = useAppSelector(state => state.user);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const handleClickClear = () => {
        setPassword('');
        setLogin('');

    }
    const handleClickSignIn = () => {
        if (!login || !password) {
            alert("Enter login and password");
            return;
        }
        dispatch(loginUser({login, password}))
    }
    useEffect(() => {
        if (user && user.login) {
            navigate("/profile");
        }},[user, navigate]);

    return (
        <div>
            <label>
                Login:
                <input type="text" value={login} onChange={(e) => setLogin(e.target.value)}/>
            </label>
            <label>
                Password:
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </label>

            <button onClick={handleClickSignIn}>Sign In</button>
            <button onClick={handleClickClear}>Clear Fields</button>
        </div>
    );
};

export default SignIn;
