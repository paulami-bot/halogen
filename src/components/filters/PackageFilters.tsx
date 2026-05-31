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
    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
        />

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none"
        >
          <option value="">Budget</option>
          <option value="under5000">Under ₹5000</option>
          <option value="5000to10000">₹5000 - ₹10000</option>
          <option value="above10000">₹10000+</option>
        </select>

        <select className="rounded-xl border border-gray-300 px-4 py-3 outline-none">
          <option>Duration</option>
          <option>1-3 Days</option>
          <option>4-7 Days</option>
          <option>7+ Days</option>
        </select>

        <select
          value={groupType}
          onChange={(e) => setGroupType(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-3 outline-none"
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