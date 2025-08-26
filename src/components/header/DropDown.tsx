import React from "react";

interface DropDownProps {
  departments: string[];
  department: string;
  setIsDepartmentDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setDepartment: React.Dispatch<React.SetStateAction<"marketing" | "sales">>;
}

const DropDown = ({
  departments,
  department,
  setIsDepartmentDropdownOpen,
  setDepartment,
}: DropDownProps) => {
  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={() => setIsDepartmentDropdownOpen(false)}
      />
      <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-[120px] w-full">
        {departments.map(dept => (
          <button
            key={dept}
            onClick={() => {
              setDepartment(dept === "sales" ? "sales" : "marketing");
              setIsDepartmentDropdownOpen(false);
            }}
            className={`w-full text-left px-3 py-2 capitalize text-sm hover:bg-[#0095a9ff] hover:text-white transition-colors first:rounded-t-lg last:rounded-b-lg cursor-pointer ${
              department === dept
                ? "bg-[#0095a9ff]/70 text-white"
                : "text-gray-700"
            }`}>
            {dept}
          </button>
        ))}
      </div>
    </>
  );
};

export default DropDown;
