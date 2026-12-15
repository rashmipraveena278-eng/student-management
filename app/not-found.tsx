import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-10 text-center">
      <h1 className="text-7xl font-bold text-blue-700">404</h1>
      <h2 className="text-2xl font-bold mt-4">Oop! Not Found This Page! </h2>
      <p className="text-slate-500 mt-2 mb-6">
        Oya hoyana page eka na, nathnam delete wela.
      </p>
      <Link href="/">
        <button className="bg-yellow-400 text-black font-bold px-6 py-2 rounded-lg">
          Go to Home
        </button>
      </Link>
    </div>
  );
}