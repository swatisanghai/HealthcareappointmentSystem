import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";


import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./pages/Register";
import Appointments from "./pages/patient/Appointments";
import DashboardLayout from "./components/DashboardLayout";
import Notifications from "./pages/patient/Notifications";
import MedicalRecords from "./pages/patient/MedicalRecords";
import BookAppointment from "./pages/patient/BookAppointment";
import DoctorAvailability from "./pages/doctor/DoctorAvailability";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorNotifications from "./pages/doctor/DoctorNotifications";
import DoctorPatientRecords from "./pages/doctor/DoctorPatientRecords";
import DoctorPatientMedicalRecords from "./pages/doctor/DoctorPatientMedicalRecords";
import CreateMedicalRecord from "./pages/doctor/CreateMedicalRecord";
import AdminAppointments from "./pages/admin/AdminAppointments";



import Login from "./pages/Login";

import PatientDashboard from "./pages/patient/PatientDashboard";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminUserDetails from "./pages/admin/AdminUserDetails";
import AdminAppointmentDetails from "./pages/admin/AdminAppointmentDetails";

function App() {

    return (

        <BrowserRouter>

            <AuthProvider>

                <Routes>

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />


                    <Route
                      path="/patient"
                      element={
                          <ProtectedRoute role="PATIENT">
                              <PatientDashboard />
                          </ProtectedRoute>
                      }
                  />

                  <Route
                      path="/patient/appointments"
                      element={
                          <ProtectedRoute role="PATIENT">
                              <DashboardLayout>
                                  <Appointments />
                              </DashboardLayout>
                          </ProtectedRoute>
                      }
                  />

                  <Route
                      path="/patient/book-appointment"
                      element={
                          <ProtectedRoute role="PATIENT">
                              <DashboardLayout>
                                  <BookAppointment />
                              </DashboardLayout>
                          </ProtectedRoute>
                      }
                  />

                  <Route
                      path="/patient/notifications"
                      element={
                          <ProtectedRoute role="PATIENT">
                              <DashboardLayout>
                                  <Notifications />
                              </DashboardLayout>
                          </ProtectedRoute>
                      }
                  />

                  <Route
                      path="/patient/medical-records"
                      element={
                          <ProtectedRoute role="PATIENT">
                              <DashboardLayout>
                                  <MedicalRecords />
                              </DashboardLayout>
                          </ProtectedRoute>
                      }
                  />

                  {/* <Route
                    path="/doctor/patient-records/:patientId"
                    element={
                        <ProtectedRoute role="DOCTOR">
                            <DoctorPatientMedicalRecords />
                        </ProtectedRoute>
                    }
                />   */}


                    <Route
                        path="/doctor"
                        element={

                            <ProtectedRoute role="DOCTOR">

                                <DoctorDashboard />

                            </ProtectedRoute>

                        }
                    />
                    <Route
                        path="/doctor/availability"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <DoctorAvailability />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/doctor/appointments"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <DoctorAppointments />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/doctor/notifications"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <DashboardLayout>
                                    <DoctorNotifications />
                                </DashboardLayout>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/doctor/patient-records"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <DoctorPatientRecords />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/doctor/patient-records/:patientId"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <DoctorPatientMedicalRecords />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/doctor/appointments/:appointmentId/medical-record"
                        element={
                            <ProtectedRoute role="DOCTOR">
                                <CreateMedicalRecord />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/users"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminUsers />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/users/:id"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminUserDetails />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/appointments"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminAppointments />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/appointments/:appointmentId"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminAppointmentDetails />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="/"
                        element={
                            <Navigate
                                to="/login"
                                replace
                            />
                        }
                    />


                    <Route
                        path="*"
                        element={
                            <Navigate
                                to="/login"
                                replace
                            />
                        }
                    />

                </Routes>

            </AuthProvider>

        </BrowserRouter>

    );
}


export default App;