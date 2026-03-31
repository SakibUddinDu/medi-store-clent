
import { SearchIcon} from "lucide-react";

function Search() {
  return (
    <div className="mb-6">
      <label className="text-sm font-medium text-foreground mb-2 block">
        Search
      </label>
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search medicines..."
          className="input-elegant pl-10"
        />
      </div>
    </div>
  );
}

export default Search;
