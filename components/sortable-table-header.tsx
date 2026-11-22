import Link from "next/link";

type SortableTableHeaderProps = {
  label: string;
  href: string;
  direction?: "asc" | "desc";
  align?: "left" | "right";
};

export default function SortableTableHeader({
  label,
  href,
  direction,
  align = "left",
}: SortableTableHeaderProps) {
  return (
    <th
      scope="col"
      aria-sort={direction ? (direction === "asc" ? "ascending" : "descending") : undefined}
      className={`px-4 py-3 font-medium ${align === "right" ? "text-right" : "text-left"}`}
    >
      <Link href={href} className="inline-flex items-center gap-1 hover:underline">
        {label}

        {direction && (
          <span aria-hidden="true" className="relative -top-0.5">
            {direction === "asc" ? "↑" : "↓"}
          </span>
        )}
      </Link>
    </th>
  );
}
