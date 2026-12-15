"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function StudentsPage() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rashmi Praveena", course: "ICT", age: 21 },
    { id: 2, name: "Chathuka Chamethma", course: "Business", age: 18 },
    { id: 3, name: "Venuri Parindya", course: "ICT", age: 20 },
  ]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("ICT");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("my-students");
    if (saved) setStudents(JSON.parse(saved));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem("my-students", JSON.stringify(students));
  }, [students, isLoaded]);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const addStudent = () => {
    if (!name.trim()) { setError("Please enter student name!"); return; }
    if (!age) { setError("Please enter age!"); return; }
    if (editingId !== null) {
      setStudents(students.map((s) => s.id === editingId ? { ...s, name, course, age: Number(age) } : s));
      setEditingId(null);
    } else {
      setStudents([...students, { id: Date.now(), name, course, age: Number(age) }]);
    }
    setName(""); setAge(""); setCourse("ICT"); setError("");
  };

  const deleteStudent = (id: number) => setStudents(students.filter((s) => s.id !== id));

  const editStudent = (s: any) => {
    setName(s.name); setCourse(s.course); setAge(String(s.age)); setEditingId(s.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getColor = (course: string) => {
    if (course === "ICT") return "bg-blue-600";
    if (course === "Business") return "bg-violet-600";
    return "bg-orange-500";
  };

  const getBadge = (course: string) => {
    if (course === "ICT") return "bg-blue-100 text-blue-800";
    if (course === "Business") return "bg-violet-100 text-violet-800";
    return "bg-orange-100 text-orange-800";
  };

  return (
    <div className="min-h-screen bg-[#F2F0FF] p-4 md:p-10">
      <div className="max-w-3xl mx-auto">
        {/* HEADER - Light purple match */}
        <div className="bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl p-6 md:p-8 text-white shadow-lg mb-6">
          <h1 className="text-3xl md:text-4xl font-black text-white">Student Hub ✨</h1>
          <p className="text-violet-100 mt-1 font-medium">Manage your students beautifully</p>
          <div className="flex gap-3 mt-5">
            <div className="bg-white/25 backdrop-blur px-4 py-2 rounded-2xl">
              <p className="text-2xl font-black text-white">{students.length}</p>
              <p className="text-xs text-violet-100 font-semibold">Total Students</p>
            </div>
            <div className="bg-white/25 backdrop-blur px-4 py-2 rounded-2xl">
              <p className="text-2xl font-black text-white">{filtered.length}</p>
              <p className="text-xs text-violet-100 font-semibold">Showing</p>
            </div>
          </div>
        </div>

        {/* FORM - White box, dark text */}
        <div className="bg-white p-5 rounded-3xl shadow-md border border-violet-100 mb-6">
          <h2 className="font-bold text-slate-900 text-lg mb-3">
            {editingId !== null ? "✏️ Edit Student" : "➕ Add New Student"}
          </h2>
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3.5 mb-3 border border-slate-300 rounded-2xl bg-[#F8F7FF] text-slate-900 placeholder:text-slate-500 font-semibold outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white"
          />
          <div className="flex gap-3">
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="flex-1 p-3.5 mb-3 border border-slate-300 rounded-2xl bg-[#F8F7FF] text-slate-900 font-semibold outline-none"
            >
              <option value="ICT">💻 ICT</option>
              <option value="Business">📊 Business</option>
              <option value="Engineering">⚙️ Engineering</option>
            </select>
            <input
              placeholder="Age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-24 p-3.5 mb-3 border border-slate-300 rounded-2xl bg-[#F8F7FF] text-slate-900 placeholder:text-slate-500 font-semibold outline-none"
            />
          </div>
          {error && <p className="text-red-600 font-bold mb-2 text-sm">⚠️ {error}</p>}
          <button onClick={addStudent} className="bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 px-6 py-3.5 rounded-2xl font-black w-full shadow-md">
            {editingId !== null ? "Update Student ✅" : "Add Student 🚀"}
          </button>
          {editingId !== null && (
            <button onClick={() => { setEditingId(null); setName(""); setAge(""); }} className="bg-slate-100 text-slate-900 px-6 py-3 rounded-2xl font-bold w-full mt-2">
              Cancel
            </button>
          )}
        </div>

        {/* SEARCH - Dark text */}
        <input
          type="text"
          placeholder="🔍 Search student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 mb-5 border border-violet-200 rounded-2xl bg-white shadow-sm text-slate-900 placeholder:text-slate-500 font-semibold outline-none focus:ring-2 focus:ring-violet-500"
        />

        {/* LIST */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-10">
              <p className="text-4xl mb-2">🔍</p>
              <p className="text-slate-700 font-semibold">No students found!</p>
            </div>
          )}
          {filtered.map((s) => (
            <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 flex justify-between items-center hover:shadow-md transition">
              <Link href={`/students/${s.id}`} className="flex items-center gap-4 flex-1">
                <div className={`w-12 h-12 ${getColor(s.course)} rounded-2xl flex items-center justify-center text-white text-xl font-black shrink-0`}>
                  {s.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 text-base">{s.name}</h2>
                  <p className="text-sm text-slate-600 font-medium">{s.course} • Age {s.age}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${getBadge(s.course)}`}>{s.course}</span>
                </div>
              </Link>
              <div className="flex gap-2 ml-2">
                <button onClick={() => editStudent(s)} className="bg-blue-50 text-blue-700 px-3.5 py-2 rounded-xl font-bold text-sm">Edit</button>
                <button onClick={() => deleteStudent(s.id)} className="bg-red-50 text-red-700 px-3.5 py-2 rounded-xl font-bold text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-500 text-xs mt-8 font-medium">Made with 💛 by Bebe</p>
      </div>
    </div>
  );
}