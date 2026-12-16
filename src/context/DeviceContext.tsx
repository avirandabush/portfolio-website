import { createContext, useContext } from "react";

export interface DeviceContextValue {
    isMobile: boolean;
}

export const DeviceContext = createContext<DeviceContextValue>({ isMobile: false });

export const useDevice = () => useContext(DeviceContext);
