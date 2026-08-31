// import {
//     createContext,
//     useContext,
//     useState
// } from "react";


// const AuthContext = createContext(null);


// export const AuthProvider = ({ children }) => {

//     const [user, setUser] = useState(() => {

//         const storedUser = localStorage.getItem("user");

//         return storedUser
//             ? JSON.parse(storedUser)
//             : null;

//     });


//     const [token, setToken] = useState(() => {

//         return localStorage.getItem("token");

//     });


//     const login = (tokenValue, userData) => {

//         localStorage.setItem(
//             "token",
//             tokenValue
//         );

//         localStorage.setItem(
//             "user",
//             JSON.stringify(userData)
//         );

//         setToken(tokenValue);

//         setUser(userData);

//     };


//     const logout = () => {

//         localStorage.removeItem("token");

//         localStorage.removeItem("user");

//         setToken(null);

//         setUser(null);

//     };


//     return (

//         <AuthContext.Provider
//             value={{
//                 user,
//                 token,
//                 login,
//                 logout
//             }}
//         >

//             {children}

//         </AuthContext.Provider>

//     );

// };


// export const useAuth = () => {

//     return useContext(AuthContext);

// };

import {
    createContext,
    useContext,
    useState
} from "react";


const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {

        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            return null;
        }

        try {
            return JSON.parse(storedUser);
        } catch (error) {
            console.error(
                "Error parsing stored user:",
                error
            );

            localStorage.removeItem("user");

            return null;
        }

    });


    const [token, setToken] = useState(() => {

        return localStorage.getItem("token");

    });


    const login = (tokenValue, userData) => {

        localStorage.setItem(
            "token",
            tokenValue
        );

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(tokenValue);

        setUser(userData);

    };


    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setToken(null);

        setUser(null);

    };


    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};


export const useAuth = () => {

    return useContext(AuthContext);

};