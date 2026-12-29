export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50">
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-3">Help for your parents, close to home.</h1>
        <p className="text-lg text-slate-600 mb-8">
          Match with trusted local caregivers for companionship, errands, meals, and light help — so seniors can stay home longer.
        </p>
        <form className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Your name</label>
            <input className="w-full border rounded-lg px-4 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input type="tel" className="w-full border rounded-lg px-4 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Senior's town / county</label>
            <input className="w-full border rounded-lg px-4 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">What kind of help?</label>
            <select className="w-full border rounded-lg px-4 py-2">
              <option>Companionship & check-ins</option>
              <option>Errands & transportation</option>
              <option>Meal prep & light housekeeping</option>
              <option>All of the above</option>
            </select>
          </div>
          <button className="w-full bg-amber-600 text-white font-semibold py-3 rounded-lg hover:bg-amber-700">
            Request a match
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-500 text-center">
          Non-medical support only. Local caregivers. Built for real families.
        </p>
      </section>
    </main>
  );
}