import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Doctlist = () => {
    const [doctor, setDoctor] = useState([]);
    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const doctorRes = await axios.get('http://localhost:3000/api/doctr')
                setDoctor(doctorRes.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchDoctor();
    }, [])
    return (
        <div>
            <h3 className="text-xl font-semibold mt-6 mb-2">Doctors</h3>
            <table className="w-full border border-gray-300 mb-6">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">Name</th>
                        <th className="p-2">Department</th>
                        <th className="p-2">Busy</th>
                    </tr>
                </thead>
                <tbody>
                    {doctor.map((doc, i) => (
                        <tr key={i} className="text-center border-t">
                            <td className="p-2">{doc.name}</td>
                            <td className="p-2">{doc.department}</td>
                            <td className="p-2">{doc.isBusy ? "Yes" : "No"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Doctlist