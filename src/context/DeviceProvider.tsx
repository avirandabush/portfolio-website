import { useEffect, useState, type ReactNode } from "react";
import { DeviceContext } from "./DeviceContext";

export const DeviceProvider = ({ children }: { children: ReactNode }) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const userAgent = navigator.userAgent;
        setIsMobile(/iPhone|iPad|iPod|Android/i.test(userAgent));
    }, []);

    return (
        <DeviceContext.Provider value={{ isMobile }}>
            {children}
        </DeviceContext.Provider>
    );
};
