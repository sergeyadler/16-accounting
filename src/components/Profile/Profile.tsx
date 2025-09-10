import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {logout} from "../../features/user/userSlice.ts";
import {useNavigate} from "react-router";

const Profile = () => {
    const user = useAppSelector(state => state.user);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    if (!user || !user.login) {
        navigate("/");
        return null;
    }
    return (
        <div>
            <h1>Welcome, {user.firstName} {user.lastName}</h1>
            <p><b>Login:</b> {user.login}</p>
            <p><b>Roles:</b> {user.roles.join(", ")}</p>

            <button onClick={() => {
                dispatch(logout());
                navigate("/");
            }}>Log out</button>
        </div>
    );
};

export default Profile;