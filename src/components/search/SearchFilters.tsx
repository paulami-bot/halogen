export default function SearchFilters() {
  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5">

      <h2 className="mb-5 text-lg font-bold">
        Filters
      </h2>

      {/* Budget */}
      <div className="mb-5">
        <label className="mb-2 block font-medium">
          Budget
        </label>

        <select className="w-full rounded-lg border p-2">
          <option>Any Budget</option>
          <option>Under ₹5,000</option>
          <option>₹5,000 - ₹10,000</option>
          <option>₹10,000 - ₹20,000</option>
          <option>₹20,000+</option>
        </select>
      </div>

      {/* Duration */}
      <div className="mb-5">
        <label className="mb-2 block font-medium">
          Duration
        </label>

        <select className="w-full rounded-lg border p-2">
          <option>Any Duration</option>
          <option>1-3 Days</option>
          <option>4-6 Days</option>
          <option>7+ Days</option>
        </select>
      </div>

      {/* Group Type */}
      <div className="mb-5">
        <label className="mb-2 block font-medium">
          Group Type
        </label>

        <select className="w-full rounded-lg border p-2">
          <option>Any Group</option>
          <option>Friends</option>
          <option>Solo Travelers</option>
          <option>Mixed Group</option>
        </select>
      </div>

      {/* Month */}
      <div className="mb-5">
        <label className="mb-2 block font-medium">
          Month
        </label>

        <select className="w-full rounded-lg border p-2">
          <option>Any Month</option>
          <option>June</option>
          <option>July</option>
          <option>August</option>
        </select>
      </div>

      <button className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-800">
        Apply Filters
      </button>

    </aside>
  );
}