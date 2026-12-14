import data from "../components/data/publications.json";
import Link from "next/link";
import PublicationItem from "../components/PublicationItem";

const Publications = (): JSX.Element => {
  return (
    <div className="w-full py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Publications
      </h1>
      <div className="divide-y divide-terracotta/60 dark:divide-terracotta-light/60 border-y border-terracotta/60 dark:border-terracotta-light/60">
        {[...data]
          // Lower id = newer
          .sort(
            (a: { id?: number }, b: { id?: number }) =>
              (a.id ?? 0) - (b.id ?? 0)
          )
          .map((publication, index) => (
            <PublicationItem
              publication={publication}
              index={index}
              key={publication.title}
            />
          ))}
      </div>
      <div className="mt-8">
        <Link
          href="/"
          className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300 inline-flex items-center gap-1 text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-1"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Publications;
