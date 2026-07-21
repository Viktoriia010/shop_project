import {NavLink} from "react-router";
// import CategoriesList from "@/components/categories/CategoriesList.tsx";
// import Category from "@/components/categories/Category.tsx";

const Menu =()=>{

        return (
            <nav className="mx-auto flex justify-center max-w-7xl gap-6 p-4 text-[16px] font-semibold bg-neutral-700">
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