export default function CategoryFilter({ categories, selected, onChange }) {
  return (
    <div className="mb-4 text-center">
      <select
        className="form-select w-50 mx-auto"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}