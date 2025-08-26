import { useContext, useState } from "react";
import DropDown from "./DropDown";
import { QueryContext } from "../../context/QueryProvider";

const Department = () => {
  const [isDepartmentDropdownOpen, setIsDepartmentDropdownOpen] =
    useState(false);
  const { query, setQuery } = useContext(QueryContext);
  const departments = ["marketing", "sales"];

  return (
    <div className="hidden sm:flex items-center justify-center relative w-[237px] h-[36px] bg-white border-2 rounded-md border-[#171a1fff] cursor-pointer">
      <button
        onClick={() => setIsDepartmentDropdownOpen(!isDepartmentDropdownOpen)}
        className="text-sm text-[#171a1fff] font-bold"
        aria-label="Select department">
        Department: <span className="capitalize">{query}</span>
      </button>

      {isDepartmentDropdownOpen && (
        <DropDown
          departments={departments}
          department={query}
          setIsDepartmentDropdownOpen={setIsDepartmentDropdownOpen}
          setDepartment={setQuery}
        />
      )}
    </div>
  );
};

export default Department;
