type ColumnVisibilityMenuProps = {
  action: string;
  columns: {
    value: string;
    label: string;
  }[];
  selectedColumns: string[];
  hiddenFields: Record<string, string>;
};

export default function ColumnVisibilityMenu({
  action,
  columns,
  selectedColumns,
  hiddenFields,
}: ColumnVisibilityMenuProps) {
  return (
    <details className="relative w-fit sm:ml-auto">
      <summary className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100">
        Колонки
      </summary>

      <form
        key={JSON.stringify(selectedColumns)}
        action={action}
        method="get"
        className="absolute left-0 sm:right-0 sm:left-auto z-10 mt-2 min-w-52 space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-md"
      >
        <input type="hidden" name="columnsConfigured" value="1" />

        {Object.entries(hiddenFields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}

        {columns.map((column) => (
          <label key={column.value} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="columns"
              value={column.value}
              defaultChecked={selectedColumns.includes(column.value)}
              className="h-4 w-4 accent-slate-900"
            />
            {column.label}
          </label>
        ))}

        <button
          type="submit"
          className="w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Применить
        </button>
      </form>
    </details>
  );
}
