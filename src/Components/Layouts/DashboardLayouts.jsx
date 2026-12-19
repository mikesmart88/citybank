import { Outlet } from "react-router"

import DashboardNavbar from "../Navbar/DashboardNav"
import BottomNavBar from "../Navbar/BottomNavbar"

export default function DashboardLayout() {
    return (
        <>
        <DashboardNavbar />
        <Outlet />
        </>
    )
}