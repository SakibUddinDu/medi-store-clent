

 const priceRanges = [
    { label: "All Prices", min: 0, max: Infinity },
    { label: "Under $10", min: 0, max: 10 },
    { label: "$10 - $25", min: 10, max: 25 },
    { label: "$25 - $50", min: 25, max: 50 },
    { label: "Over $50", min: 50, max: Infinity },
  ];

export default function PriceRanges() {

  return (
    <div className="mb-6">
      <label className="text-sm font-medium text-foreground mb-3 block">
        Price Range
      </label>
      <div className="space-y-2">
        {priceRanges.map((range, index) => (
          <label
            key={range.label}
            className="flex items-center gap-3 cursor-pointer group animate-fade-in"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <input
              type="radio"
              name="price"
              className="w-4 h-4 text-primary border-border focus:ring-primary/20"
              defaultChecked={index === 0}
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              {range.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
