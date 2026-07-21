
import Menu from "@/components/another/Menu.tsx";
import {Outlet} from "react-router";

const Layout = ()=>{
    return (<>
        <Menu/>
        <Outlet/>
    </>)
}
export default Layout