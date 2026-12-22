export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
          <span className="text-2xl font-bold text-white">₹</span>
        </div>
        <h1 className="text-2xl font-bold mb-4">Loading...</h1>
      </div>
    </main>
  );
}