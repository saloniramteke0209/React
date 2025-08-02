import axios from 'axios'
import React, { useEffect, useState } from 'react'

const PatientApplist = () => {
    const [appoinmentDate, setAppoinmentDate] = useState([])
    useEffect(() => {
        const fetchAppoinment = async () => {
            try {
                const AppoinmentRes = await axios.get('http://localhost:3000/api/appoint')
                setAppoinmentDate(AppoinmentRes.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchAppoinment();
    }, [])
    return (
        <div>
            <div>
                <h2 className="text-xl font-semibold mb-4">Patient Appointments</h2>
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2">Patient Name</th>
                            <th className="p-2">Appointment Date</th>
                            <th className="p-2">Time</th>
                            <th className="p-2">Department</th>
                            <th className="p-2">Reason</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appoinmentDate.map((a, i) => (
                            <tr key={i} className="border-t text-center">
                                <td className="p-2">{a.Name}</td>
                                <td className="p-2">{a.Date}</td>
                                <td className="p-2">{a.Time}</td>
                                <td className="p-2">{a.Department}</td>
                                <td className="p-2">{a.Reason}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default PatientApplist
