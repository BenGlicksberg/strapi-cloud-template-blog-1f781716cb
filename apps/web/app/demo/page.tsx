"use client";

import FilterBar from "@/components/ui/filter-bar";
import Pagination from "@/components/ui/pagination";
import { useState } from "react";

const TOTAL_ITEMS = 50; // Example total for demonstration
const CATEGORIES = ["News", "Publications", "Media", "Blogs"];

export default function DemoPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const totalPages = Math.ceil(TOTAL_ITEMS / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const handleFilterChange = (filters: string[]) => {
    setSelectedFilters(filters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  return (
    <div className="min-h-screen pb-6 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Demo Page</h1>

        {/* Filter Bar Component */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">
            Filter Bar Component
          </h2>
          <FilterBar
            categories={CATEGORIES}
            selectedCategories={selectedFilters}
            onCategoriesChange={handleFilterChange}
          />
        </div>

        {/* Pagination Component */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-4">
            Pagination Component
          </h2>
          <div className="">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              itemsPerPage={itemsPerPage}
              totalItems={TOTAL_ITEMS}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
