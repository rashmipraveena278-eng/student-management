"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function StudentDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [student, setStudent] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("my-students");
    if (saved) {
      const all = JSON.parse(saved);
      const found = all.find((s: any) => s.id === id);
      setStudent(found || null);
    }
    setIsLoaded(true);
  }, [id]);

  if (!isLoaded) {
    return <div className="p-10">Loading... 💙</div>;
  }

  if (!student) {
    return (
      <div className="min-h-screen p-10 bg-white text-center">
        <h1 className="text-2xl font-bold text-red-500 mb-4">
          Student not found! 🥹
        </h1>
        <Link
          href="/students"
          className="bg-blue-500 text-white px-6 py-2 rounded-lg font-bold"
        >
          Back to List
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-10 bg-white">
      <Link
        href="/students"
        className="bg-slate-200 px-4 py-2 rounded-lg font-bold text-sm"
      >
        ← Back to List
      </Link>

      <div className="bg-blue-50 p-8 rounded-2xl shadow-md mt-6 border-l-4 border-yellow-400 max-w-md">
        <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-3xl font-bold mb-4">
          {student.name.charAt(0)}
        </div>
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          {student.name}
        </h1>
        <p className="text-slate-600 text-lg mb-1">
          Course: {student.course}
        </p>
        <p className="text-slate-600 text-lg mb-1">Age: {student.age}</p>
        <p className="text-slate-400 text-sm">ID: {student.id}</p>
      </div>
    </div>
  );
}