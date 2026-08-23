import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const Menu = () => {
    const { isAuthenticated, logout } = useAuth();

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `transition-colors duration-200 whitespace-nowrap ${
            isActive
                ? "text-white underline"
                : "text-white/50 hover:text-white"
        }`;

    return (
        <nav className="w-full bg-neutral-700 p-4">

            <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-3">

                {/* Основне меню */}
                <div className="flex flex-wrap justify-center gap-6 text-[16px] font-semibold">
                    <NavLink
                        to="/categories"
                        className={linkClass}
                    >
                        Categories
                    </NavLink>

                    <NavLink
                        to="/"
                        className={linkClass}
                    >
                        Products
                    </NavLink>

                    <NavLink
                        to="/contacts"
                        className={linkClass}
                    >
                        Contacts
                    </NavLink>
                </div>

                {/* Авторизація */}
                <div className="md:absolute md:right-4 flex items-center gap-3 text-sm">
                    {isAuthenticated ? (
                        <>
                            <NavLink
                                to="/dashboard"
                                className="whitespace-nowrap text-white/70 transition-colors hover:text-white"
                            >
                                <img src="/profile-circle.png" alt="Logo" className="w-7 h-7"/>
                            </NavLink>

                            <button
                                onClick={logout}
                                className="whitespace-nowrap text-white/70 transition-colors hover:text-red-400"
                            >
                                Вийти
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/login"
                                className="whitespace-nowrap text-white/70 transition-colors hover:text-white"
                            >
                                Увійти
                            </NavLink>

                            <NavLink
                                to="/register"
                                className="whitespace-nowrap text-white/70 transition-colors hover:text-white"
                            >
                                Реєстрація
                            </NavLink>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
};

export default Menu;