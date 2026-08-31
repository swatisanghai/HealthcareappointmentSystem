import { useAuth } from "../context/AuthContext";


const Navbar = () => {

    const { user, logout } = useAuth();


    return (

        <header className="flex h-16 items-center justify-between bg-white px-6 shadow-sm">

            <div>

                <h1 className="text-xl font-bold text-blue-600">
                    Healthcare Appointment System
                </h1>

            </div>


            <div className="flex items-center gap-4">

                {user && (

                    <span className="hidden text-sm text-slate-600 sm:block">

                        Welcome, {user.name}

                    </span>

                )}


                <button
                    type="button"
                    onClick={logout}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                >
                    Logout
                </button>

            </div>

        </header>

    );

};


export default Navbar;

