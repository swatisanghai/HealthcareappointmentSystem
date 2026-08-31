import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";


const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();


    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setLoading(true);


        try {

            const response =
                await api.post(
                    "/auth/login",
                    {
                        email,
                        password
                    }
                );


            const {
                token,
                user
            } = response.data;

            console.log("LOGIN RESPONSE:", response.data);
            console.log("TOKEN:", token);
            console.log("USER:", user);

            login(token, user);


            if (user.role === "PATIENT") {

                navigate("/patient");

            }
            else if (user.role === "DOCTOR") {

                navigate("/doctor");
                

            }

            else if (user.role === "ADMIN") {

                navigate("/admin");

            }
            else {

                navigate("/");

            }


        }
        catch (error) {

            setError(
                error.response?.data?.message ||
                "Login failed. Please check your credentials."
            );

        }
        finally {

            setLoading(false);

        }
    };


    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

            <div className="w-full max-w-md">

                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <div className="text-center mb-8">

                        <h1 className="text-3xl font-bold text-slate-800">
                            Healthcare System
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Sign in to your account
                        </p>

                    </div>


                    {error && (

                        <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">

                            {error}

                        </div>

                    )}


                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        <div>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {loading
                                ? "Signing in..."
                                : "Sign In"
                            }

                        </button>
                        <div className="mt-6 text-center text-sm text-slate-600">

                            Don't have an account?{" "}

                            <Link
                                to="/register"
                                className="font-medium text-blue-600 hover:text-blue-700"
                            >
                                Create an account
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );
};


export default Login;