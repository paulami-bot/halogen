type PackageFiltersProps = {
  search: string;
  setSearch: (value: string) => void;

  budget: string;
  setBudget: (value: string) => void;

  groupType: string;
  setGroupType: (value: string) => void;
};

export default function PackageFilters({
  search,
  setSearch,
  budget,
  setBudget,
  groupType,
  setGroupType,
}: PackageFiltersProps) {
  return (
    <div className="mb-10 rounded-3xl border border-blue-100 bg-white p-6 shadow-xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Find Your Next Adventure
          </h3>

          <p className="text-sm text-slate-600">
            Search trusted trips hosted by verified travelers.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            h-14
            rounded-xl
            border-2
            border-blue-100
            bg-white
            px-4
            text-slate-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
          "
        />

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="
            h-14
            rounded-xl
            border-2
            border-blue-100
            bg-white
            px-4
            text-slate-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
          "
        >
          <option value="">Budget</option>
          <option value="under5000">Under ₹5000</option>
          <option value="5000to10000">₹5000 - ₹10000</option>
          <option value="above10000">₹10000+</option>
        </select>

        <select
          className="
            h-14
            rounded-xl
            border-2
            border-blue-100
            bg-white
            px-4
            text-slate-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
          "
        >
          <option>Duration</option>
          <option>1-3 Days</option>
          <option>4-7 Days</option>
          <option>7+ Days</option>
        </select>

        <select
          value={groupType}
          onChange={(e) => setGroupType(e.target.value)}
          className="
            h-14
            rounded-xl
            border-2
            border-blue-100
            bg-white
            px-4
            text-slate-800
            outline-none
            transition
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
          "
        >
          <option value="">Group Type</option>
          <option value="friends">Friends</option>
          <option value="strangers">Strangers</option>
          <option value="mixed">Mixed</option>
        </select>
      </div>
    </div>
  );
}