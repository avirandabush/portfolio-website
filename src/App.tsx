import "./App.css"
import { lazy, Suspense, useEffect, useState } from "react"
import { Screen } from "./types/Screen"
import { useDevice } from "./context/DeviceContext"
import Loader from "./components/shared/Loader"
import TopContactBar from "./components/desktop/contactBar/TopContactBar"
import AppsDock from "./components/desktop/appsDock/AppsDock"
import ContactDock from "./components/mobile/contactDock/ContactDock"
import TopMobileBar from "./components/mobile/TopMobileBar/TopMobileBar"

const HomeScreen = lazy(() => import("./layouts/HomeScreen"))
const AboutScreen = lazy(() => import("./layouts/AboutScreen"))
const IosProjectsScreen = lazy(() => import("./layouts/IosProjectsScreen"))
const AndroidProjectsScreen = lazy(() => import("./layouts/AndroidProjectsScreen"))
const ReactProjectsScreen = lazy(() => import("./layouts/ReactProjectsScreen"))
const OtherProjectsScreen = lazy(() => import("./layouts/OtherProjectsScreen"))

function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const { isMobile } = useDevice();

  const TopBar = isMobile
    ? <TopMobileBar onNavigate={setActiveScreen} />
    : <TopContactBar onNavigate={setActiveScreen} />;

  const BottomBar = isMobile
    ? <ContactDock />
    : <AppsDock activeScreen={activeScreen} onNavigate={setActiveScreen} />;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`app ${isMobile ? 'mobile' : 'desktop'}`}>
      <div className={`container ${isMobile ? 'mobile' : 'desktop'}`}>
        {isSplashVisible ? (
          <div className="splash-container">
            <Loader />
          </div>
        ) : (
          <>
            {TopBar}

            <div className="content">
              <Suspense fallback={<div className="splash-container"><Loader /></div>}>
                {activeScreen === Screen.Home && <HomeScreen />}
                {activeScreen === Screen.About && <AboutScreen onClose={() => setActiveScreen(Screen.Home)} />}
                {activeScreen === Screen.iOS && <IosProjectsScreen />}
                {activeScreen === Screen.Android && <AndroidProjectsScreen />}
                {activeScreen === Screen.React && <ReactProjectsScreen />}
                {activeScreen === Screen.Other && <OtherProjectsScreen />}
              </Suspense>
            </div>

            {BottomBar}
          </>
        )}
      </div>
    </div>
  )
}

export default App
