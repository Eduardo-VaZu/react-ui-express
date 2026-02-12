import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <>
            <Header />
            <div className="max-w-7xl mx-auto px-4 mt-10 p-10 bg-white shadow-lg rounded-2xl">
                <Outlet />
            </div>
        </>
    )
}
