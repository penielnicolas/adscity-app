import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import { useAuth } from "../contexts/auth";
import { useState } from "react";
import { apps } from "../config";
import Footer from "../common/Footer";
import AppsModal from "../components/AppsModal";


const AppLayout = () => {
    const { currentUser } = useAuth();
    const [isAppsModalOpen, setIsAppsModalOpen] = useState(false);

    console.log("Current User :", currentUser)

    return (
        <div>
            <Header
                currentUser={currentUser}
                openAppsMenu={() => setIsAppsModalOpen(true)}
            />

            <Outlet />

            <AppsModal
                apps={apps}
                isOpen={isAppsModalOpen}
                onClose={() => setIsAppsModalOpen(false)}
            />

            <Footer />
        </div>
    )
};

export default AppLayout;