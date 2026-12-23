export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4 animate-pulse">
          <span className="text-2xl font-bold text-white">₹</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Completing setup...</h1>
        <p className="text-gray-600">Please wait while we connect your account.</p>
      </div>
    </main>
  );
}