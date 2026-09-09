import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Modal from "@/components/another/Modal.tsx";
import {useState} from "react";
import {LoginPage} from "@/pages/LoginPage.tsx";
// import RegisterPage from "@/pages/RegisterPage.tsx";
import {RegisterPage} from "@/pages/RegisterPage.tsx";

const Menu = () => {
    const { isAuthenticated, logout } = useAuth();
    const [modal, setModal] = useState<"login" | "register" | null>(null);


    const closeModal = () => setModal(null);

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

                            <button className="whitespace-nowrap border-0 bg-transparent p-0 text-sm text-white/70 transition-colors hover:text-white"
                                        onClick={() => setModal("login")}>Увійти</button>
                            <Modal open={modal !== null}
                                   closeModal={closeModal}>
                                {modal === "login" && (
                                          <LoginPage
                                    onRegister={() => setModal("register")}/>
                            )}
                            </Modal>


                            <button className="whitespace-nowrap border-0 bg-transparent p-0 text-sm text-white/70 transition-colors hover:text-white"
                                    onClick={() => setModal("register")}>Реєстрація</button>

                            <Modal open={modal !== null}
                                   closeModal={closeModal}
                            >{modal === "register" && (
                                <RegisterPage
                                    onRegister={() => setModal("login")}/>
                            )}
                            </Modal>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
};

export default Menu;