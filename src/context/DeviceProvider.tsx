import { useEffect, useState, type ReactNode } from "react";
import { DeviceContext } from "./DeviceContext";

export const DeviceProvider = ({ children }: { children: ReactNode }) => {
    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia("(max-width: 767px)").matches,
    );

    useEffect(() => {
        const mobileViewport = window.matchMedia("(max-width: 767px)");
        const updateDevice = (event: MediaQueryListEvent) => setIsMobile(event.matches);

        setIsMobile(mobileViewport.matches);
        mobileViewport.addEventListener("change", updateDevice);

        return () => mobileViewport.removeEventListener("change", updateDevice);
    }, []);

    return (
        <DeviceContext.Provider value={{ isMobile }}>
            {children}
        </DeviceContext.Provider>
    );
};
