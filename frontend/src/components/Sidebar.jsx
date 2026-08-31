import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const Sidebar = () => {

    const { user } = useAuth();


    const linkClass = ({ isActive }) => {

        return `block rounded-lg px-4 py-3 text-sm font-medium transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-slate-700 hover:bg-slate-100"
        }`;

    };


    return (

        <aside className="min-h-[calc(100vh-4rem)] w-64 bg-white p-4 shadow-sm">

            <nav className="space-y-2">

                {/* Dashboard */}

                        <NavLink
                            to={
                                user?.role === "ADMIN"
                                    ? "/admin"
                                    : user?.role === "DOCTOR"
                                        ? "/doctor"
                                        : "/patient"
                            }
                            className={linkClass}
                        >
                            Dashboard
                        </NavLink>

                {/* PATIENT MENU */}

                {user?.role === "PATIENT" && (

                    <>

                        <NavLink
                            to="/patient/appointments"
                            className={linkClass}
                        >
                            Appointments
                        </NavLink>


                        <NavLink
                            to="/patient/book-appointment"
                            className={linkClass}
                        >
                            Book Appointment
                        </NavLink>


                        <NavLink
                            to="/patient/notifications"
                            className={linkClass}
                        >
                            Notifications
                        </NavLink>


                        <NavLink
                            to="/patient/medical-records"
                            className={linkClass}
                        >
                            Medical Records
                        </NavLink>

                    </>

                )}


                {/* DOCTOR MENU */}

               

{user?.role === "DOCTOR" && (

    <>

        <NavLink
            to="/doctor/appointments"
            className={linkClass}
        >
            Appointments
        </NavLink>


        <NavLink
            to="/doctor/availability"
            className={linkClass}
        >
            Availability
        </NavLink>


        <NavLink
            to="/doctor/patient-records"
            className={linkClass}
        >
            Patient Records
        </NavLink>


        <NavLink
            to="/doctor/notifications"
            className={linkClass}
        >
            Notifications
        </NavLink>

    </>

)}

{/* ADMIN MENU */}

{user?.role === "ADMIN" && (

    <>

        <NavLink
            to="/admin/users"
            className={linkClass}
        >
            Manage Users
        </NavLink>


        <NavLink
            to="/admin/appointments"
            className={linkClass}
        >
            Manage Appointments
        </NavLink>

    </>

)}

            </nav>

        </aside>

    );

};


export default Sidebar;