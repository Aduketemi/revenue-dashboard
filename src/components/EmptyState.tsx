import React from "react";
import { FileText } from "lucide-react";

interface EmptyStateProps {
  onClear?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onClear }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16">
      <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#F8F9FC] shadow-[0px_2px_4px_0px_#2D3B430D,0px_2px_6px_0px_#2D3B430F] mb-6">
        <FileText className="w-6 h-6 text-gray-600" />
      </div>

      <h2 className="text-xl font-bold mb-2">
        No matching transaction found for the selected filter
      </h2>
      <p className="text-gray-500 mb-6">
        Change your filters to see more results, or add a new product.
      </p>

      <button
        onClick={onClear}
        className="px-6 py-2 rounded-full bg-[#F8F9FC] hover:bg-[#EFF1F6] font-semibold text-sm text-gray-700 shadow-sm transition"
      >
        Clear Filter
      </button>
    </div>
  );
};

export default EmptyState;
