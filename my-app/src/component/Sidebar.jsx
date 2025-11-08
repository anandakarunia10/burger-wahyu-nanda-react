import { Link } from "react-router-dom";

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <div
      className={`bg-gray-800 text-white ${
        collapsed ? "w-16" : "w-48"
      } transition-all duration-300`}
    >
      <button
        onClick={onToggle}
        className="p-2 text-sm bg-gray-700 w-full text-left"
      >
        {collapsed ? ">>" : "Collapse"}
      </button>
      <ul className="p-2">
        <li>
          <Link to="/admin/dashboard" className="block py-2 hover:bg-gray-700">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/transactions" className="block py-2 hover:bg-gray-700">
            Transaksi
          </Link>
        </li>
        <li>
          <Link to="/admin/about" className="block py-2 hover:bg-gray-700">
            About
          </Link>
        </li>
      </ul>
    </div>
  );
}
