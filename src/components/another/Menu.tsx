import {NavLink} from "react-router";


const Menu =()=>{

        return (
            <nav className=" flex justify-center max-w-full gap-6 p-4 text-[16px] font-semibold bg-neutral-700">
                <NavLink
                    to="/categories"
                    className={({ isActive }) => `transition-colors duration-200 " +
                        ${isActive ? "text-white underline " : "text-white/50 hover:text-white"}`
                    }
                >
                    Categories
                </NavLink>

                <NavLink
                    to="/"
                    className={({ isActive }) => `transition-colors duration-200 " +
                        ${isActive ? "text-white underline " : "text-white/50 hover:text-white"}`
                    }
                >
                    Products
                </NavLink>

                <NavLink
                    to="/contacts"
                    className={({ isActive }) => `transition-colors duration-200 " +
                        ${isActive ? "text-white underline " : "text-white/50 hover:text-white"}`
                    }
                >
                    Contacts
                </NavLink>
            </nav>
        );

}
export default Menu;