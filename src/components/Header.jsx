import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">
                    CRUD App
                </h1>
                <nav className="flex sm:gap-4 gap-1">
                    <Link
                        to="/"
                        className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                    >
                        Home
                    </Link>
                    <Link
                        to="/view"
                        className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                    >
                        View Data
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;