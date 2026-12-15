import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F0FF] p-4 md:p-10">
      <div className="max-w-3xl mx-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-violet-600 rounded-2xl flex items-center justify-center text-white text-xl font-black">
              S
            </div>
            <h1 className="font-black text-slate-900 text-xl">Student Hub</h1>
          </div>
          <Link href="/students" className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-sm shadow-sm border border-violet-100">
            View Students →
          </Link>
        </div>

        {/* HERO - Light violet match */}
        <div className="bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl p-7 md:p-10 text-white shadow-lg mb-6 relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/20 rounded-full"></div>
          <div className="absolute right-16 bottom-0 w-20 h-20 bg-white/10 rounded-full"></div>
          <p className="text-violet-100 font-bold text-sm mb-2">✨ WELCOME BACK, BEBE!</p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight text-white">
            Manage Students<br />Beautifully.
          </h1>
          <p className="text-violet-100 font-medium mt-3 max-w-md">
            Add, search, edit and delete students in one beautiful place. Everything saves automatically!
          </p>
          <div className="flex gap-3 mt-6">
            <Link href="/students" className="bg-amber-400 text-slate-900 px-6 py-3.5 rounded-2xl font-black shadow-md">
              Go to Students 🚀
            </Link>
            <Link href="/students" className="bg-white/20 backdrop-blur text-white px-6 py-3.5 rounded-2xl font-bold">
              + Add Student
            </Link>
          </div>
        </div>

        {/* 3 CARDS */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 text-center">
            <p className="text-2xl mb-1">➕</p>
            <p className="font-black text-slate-900">Add</p>
            <p className="text-xs text-slate-500 font-medium">New student</p>
          </div>
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 text-center">
            <p className="text-2xl mb-1">🔍</p>
            <p className="font-black text-slate-900">Search</p>
            <p className="text-xs text-slate-500 font-medium">Find fast</p>
          </div>
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 text-center">
            <p className="text-2xl mb-1">✏️</p>
            <p className="font-black text-slate-900">Edit</p>
            <p className="text-xs text-slate-500 font-medium">Update easy</p>
          </div>
        </div>

        {/* COURSES */}
        <h2 className="font-black text-slate-900 text-lg mb-3">Browse by Course 📚</h2>
        <div className="space-y-3">
          <Link href="/students" className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 flex items-center justify-between hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl">💻</div>
              <div>
                <p className="font-bold text-slate-900">ICT</p>
                <p className="text-sm text-slate-500 font-medium">Information Technology</p>
              </div>
            </div>
            <span className="text-slate-400 font-black">→</span>
          </Link>

          <Link href="/students" className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 flex items-center justify-between hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center text-white text-xl">📊</div>
              <div>
                <p className="font-bold text-slate-900">Business</p>
                <p className="text-sm text-slate-500 font-medium">Business Management</p>
              </div>
            </div>
            <span className="text-slate-400 font-black">→</span>
          </Link>

          <Link href="/students" className="bg-white p-4 rounded-3xl shadow-sm border border-violet-100 flex items-center justify-between hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl">⚙️</div>
              <div>
                <p className="font-bold text-slate-900">Engineering</p>
                <p className="text-sm text-slate-500 font-medium">Engineering & Tech</p>
              </div>
            </div>
            <span className="text-slate-400 font-black">→</span>
          </Link>
        </div>

        {/* BOTTOM BUTTON */}
        <Link href="/students" className="block text-center bg-slate-900 text-white py-4 rounded-3xl font-black mt-6 shadow-lg">
          View All Students →
        </Link>
        <p className="text-center text-slate-500 text-xs mt-4 font-medium">Made with 💛 by Bebe</p>
      </div>
    </div>
  );
}