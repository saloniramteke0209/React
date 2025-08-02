import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Comp/Login.jsx'
// import PrivateRoute from './Header/ProtectedRoute.jsx'
import Admin from './Comp/Admin.jsx'
import Doctor from './Comp/Doctor.jsx'
import Patient from './Comp/Patient.jsx'
import PrivateRoute from './Comp/ProtectedRoute.jsx'
import Appointment from './Comp/Appointment.jsx'
import Admhome from './Home/Admhome.jsx'
import Dochome from './Home/Dochome.jsx'
import Patihome from './Home/Patihome.jsx'
import About from './Comp/About.jsx'
import Contact from './Comp/Contact.jsx'
import Patilist from './List/Patilist.jsx'
import Doclist from './List/Doclist.jsx'
import Applist from './List/applist.jsx'
import Doctlist from './List/Doctlist.jsx'
import PatientApplist from './List/PatientApplist.jsx'
//import MainLayout from './Layout.jsx'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path='/admhome' element={<Admhome />} />
        <Route path='/dochome' element={<Dochome />} />
        <Route path='/patihome' element={<Patihome />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/patilist' element={<Patilist />} />
        <Route path='/doclist' element={<Doclist />} />
        <Route path='/doctlist' element={<Doctlist />} />
        <Route path='/applist' element={<Applist />} />
        <Route path='/patientapplist' element={<PatientApplist />} />
        <Route path='/admin/*' element={
          <PrivateRoute role="admin">
            <Admin />
          </PrivateRoute>} />
        <Route path='/doctor/*' element={
          <PrivateRoute role="doctor">
            <Doctor />
          </PrivateRoute>} />
        <Route path='/patient/*' element={
          <PrivateRoute role="patient">
            <Patient />
          </PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;













