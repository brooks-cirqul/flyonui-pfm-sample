export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Tailwind Test</h1>
        <button className="btn btn-primary">FlyonUI Button</button>
        <div className="mt-4">
          <input type="text" className="input input-bordered" placeholder="FlyonUI Input" />
        </div>
      </div>
    </div>
  )
}
