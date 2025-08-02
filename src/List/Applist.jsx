import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Applist = () => {
    const [appointment, setAppointment] = useState([])
    useEffect(() => {
        const fetchAppoinment = async () => {
            try {
                const appoinmentRes = await axios.get('http://localhost:3000/api/appoi')
                setAppointment(appoinmentRes.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchAppoinment();
    }, [])
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">All Appointments</h2>
            <table className="w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">Name</th>
                        <th className="p-2">Number</th>
                        <th className="p-2">Record</th>
                        <th className="p-2">Reason</th>
                        <th className="p-2">Department</th>
                        <th className="p-2">Date</th>
                        <th className="p-2">Time</th>
                    </tr>
                </thead>
                <tbody>
                    {appointment.map((app, i) => (
                        <tr key={i} className="text-center border-t">
                            <td className="p-2">{app.Name}</td>
                            <td className="p-2">{app.Number}</td>
                            <td className="p-2">{app.Record}</td>
                            <td className="p-2">{app.Reason}</td>
                            <td className="p-2">{app.Department}</td>
                            <td className="p-2">{app.Date}</td>
                            <td className="p-2">{app.Time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Applist
