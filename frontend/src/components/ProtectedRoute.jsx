import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const ProtectedRoute = ({ children, role }) => {

    const { user, token } = useAuth();


    console.log(
        "ProtectedRoute:",
        {
            user,
            token,
            requiredRole: role
        }
    );


    if (!user) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    if (role && user.role !== role) {

        return (
            <Navigate
                to="/"
                replace
            />
        );

    }


    return children;

};


export default ProtectedRoute;

