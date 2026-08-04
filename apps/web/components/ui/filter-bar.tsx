"use client";

import React from "react";

interface FilterBarProps {
  categories: string[];
  selectedCategories: string[];
  onCategoriesChange: (selectedCategories: string[]) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  selectedCategories,
  onCategoriesChange,
}) => {
  const isAllSelected =
    selectedCategories.length === 0 ||
    selectedCategories.length === categories.length;

  // Handle "All" selection
  const handleAllSelection = () => {
    onCategoriesChange([]);
  };

  // Handle individual category selection
  const handleCategorySelection = (category: string) => {
    let newSelectedCategories: string[];

    if (selectedCategories.includes(category)) {
      // Deselect category
      newSelectedCategories = selectedCategories.filter(
        (cat) => cat !== category
      );
    } else {
      // Select category
      newSelectedCategories = [...selectedCategories, category];
    }

    // If no categories selected, activate "All"
    if (newSelectedCategories.length === 0) {
      onCategoriesChange([]);
      return;
    }

    // If all categories are selected, activate "All"
    if (newSelectedCategories.length === categories.length) {
      onCategoriesChange([]);
      return;
    }

    // Normal selection
    onCategoriesChange(newSelectedCategories);
  };

  return (
    <div className="flex flex-wrap items-center">
      {/* All Option */}
      <button
        onClick={handleAllSelection}
        className={`flex items-center gap-2 px-3 py-2 transition-colors hover:bg-gray-50 ${
          isAllSelected ? "text-primary" : "text-gray-700"
        }`}
        aria-pressed={isAllSelected}
        aria-label="Filter by all categories"
      >
        <div
          className={`w-4 h-4 border-2 flex items-center justify-center transition-colors ${
            isAllSelected
              ? "bg-primary border-primary"
              : "border-gray-300 bg-white"
          }`}
        >
          {isAllSelected && <div className="h-[6px] w-[6px] bg-white"></div>}
        </div>
        <span className="text-sm font-medium">All</span>
      </button>

      {/* Individual Category Options */}
      {categories.map((category) => {
        const isSelected = selectedCategories.includes(category);

        return (
          <button
            key={category}
            onClick={() => handleCategorySelection(category)}
            className={`flex items-center gap-2 px-3 py-2 transition-colors hover:bg-gray-50 ${
              isSelected ? "text-primary" : "text-gray-700"
            }`}
            aria-pressed={isSelected}
            aria-label={`Filter by ${category}`}
          >
            {/* Custom Checkbox */}
            <div
              className={`w-4 h-4 border-2 flex items-center justify-center transition-colors ${
                isSelected
                  ? "bg-primary border-primary"
                  : "border-gray-300 bg-white"
              }`}
            >
              {isSelected && <div className="h-[6px] w-[6px] bg-white"></div>}
            </div>
            <span className="text-sm font-medium">{category}</span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
