import SearchFilters from "../../components/search/SearchFilters";
import SearchResults from "../../components/search/SearchResults";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const params = await searchParams;
  const destination = params.destination || "All Destinations";

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <h1 className="mb-8 text-4xl font-bold">
        Search Results for {destination}
      </h1>

      <div className="grid gap-8 md:grid-cols-[280px_1fr]">

        <SearchFilters />

        <SearchResults destination={destination} />

      </div>

    </main>
  );
}