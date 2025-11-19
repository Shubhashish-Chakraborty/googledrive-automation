"use client";

import { useEffect, useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:3001/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Student Data</h1>

      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Roll</th>
            <th className="p-3 border">Branch</th>
            <th className="p-3 border">CGPA</th>
            <th className="p-3 border">Skills</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td className="p-3 border">{s.name}</td>
              <td className="p-3 border">{s.roll}</td>
              <td className="p-3 border">{s.branch}</td>
              <td className="p-3 border">{s.cgpa}</td>
              <td className="p-3 border">{s.skills}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
