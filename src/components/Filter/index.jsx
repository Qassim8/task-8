import { IoSearchSharp } from "react-icons/io5";

const Filter = ({ filters }) => {
  return (
    <div className="md:w-92">
      <details className="group transition-all duration-300 ease-linear">
        <summary className="text-sm md:text-lg flex justify-between items-center pb-5 border-b border-gray-300 cursor-pointer font-semibold text-main list-none">
          Categories
          <span className="transition-transform duration-300 group-open:rotate-180">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-chevron-down w-6 h-6 text-alt"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </span>
        </summary>
        <div className="flex flex-col gap-5 py-3">
          <div className="flex items-center relative">
            <IoSearchSharp className="absolute left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="py-2 pl-10 pr-4 bg-[#F5F5F5] rounded-md outline-0 w-full"
            />
          </div>
          <div className="flex flex-col gap-2">
            {filters.map((item, id) => (
              <div key={id} className="flex items-center gap-1">
                <input type="checkbox" /> <span>{item}</span>
              </div>
            ))}
          </div>
          <button className="capitalize py-3 rounded-md bg-black text-white">
            Apply
          </button>
        </div>
      </details>
    </div>
  );
};

export default Filter;
