export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-600 font-bold">Loading... Process</p>
    </div>
  );
}