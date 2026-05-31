type SearchResultsProps = {
  destination: string;
};

export default function SearchResults({
  destination,
}: SearchResultsProps) {
  return (
    <div>

      <h2 className="mb-6 text-2xl font-bold">
        Trips for {destination}
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-xl border p-5">
          <h3 className="text-xl font-bold">
            {destination} Beach Escape
          </h3>

          <p className="mt-2 text-gray-600">
            4 Days • Group Travel • ₹8,999
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <h3 className="text-xl font-bold">
            {destination} Backpacking Tour
          </h3>

          <p className="mt-2 text-gray-600">
            6 Days • Stranger Group • ₹12,999
          </p>
        </div>

      </div>

    </div>
  );
}