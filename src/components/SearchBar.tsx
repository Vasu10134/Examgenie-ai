import React from "react";
import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
};

const SearchBar: React.FC<Props> = ({ value, onChange, placeholder, onSubmit }) => {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSubmit) {
      onSubmit();
    }
  };

  return (
    <div className="flex justify-center max-w-md mx-auto mb-8">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder={placeholder || "Search..."}
        className="w-full px-4 py-2 rounded-l-md border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={onSubmit}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-md"
      >
        <Search className="w-4 h-4" />
      </button>
    </div>
  );
};

export default SearchBar;
