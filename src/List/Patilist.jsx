import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Patilist = () => {
    const [patient, setPatient] = useState([]);
    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const patientRes = await axios.get('http://localhost:3000/api/patie')
                setPatient(patientRes.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchPatient();
    }, [])
    return (
        <div>
            <h3 className="text-xl font-semibold mb-2">Patients</h3>
            <table className="w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">Name</th>
                        <th className="p-2">Appointment Date</th>
                        {/* <th className="p-2">Payment</th> */}
                    </tr>
                </thead>
                <tbody>
                    {patient.map((pat, i) => (
                        <tr key={i} className="text-center border-t">
                            <td className="p-2">{pat.name}</td>
                            <td className="p-2">{pat.appointmentDate}</td>
                            {/* <td className="p-2">{pat.paymentDone}</td> */}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Patilist
