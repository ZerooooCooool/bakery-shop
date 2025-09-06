import SignUp from "../templates/SignUp.tsx";
import type {LoginData} from "../../utils/app-types.ts";
import {useAppDispatch} from "../../redux/hooks.ts";
import {setAuthUser} from "../../redux/slices/AuthSlice.ts";
import {useNavigate} from "react-router-dom";
import {registerWithEmailPassword} from "../../firebase/firebaseAuthService.ts";

const Register = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const registerHandler = async (data: LoginData) => {
        try {
            const authUser = await registerWithEmailPassword(data);
            dispatch(setAuthUser(authUser));
            navigate('/');
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <div>
            <SignUp func={registerHandler}/>
        </div>
    );
};

export default Register;