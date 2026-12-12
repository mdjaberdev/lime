import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import RootLayout from "./components/layouts/RootLayout";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";

const Home = lazy(() => import("./components/pages/Home"));
const About = lazy(() => import("./components/pages/About"));
const Whylime = lazy(() => import("./components/pages/Whylime"));
const Vehicles = lazy(() => import("./components/pages/Vehicles"));
const Locations = lazy(() => import("./components/pages/Locations"));
const Advertise = lazy(() => import("./components/pages/Advertise"));
const Blog = lazy(() => import("./components/pages/Blog"));
const Help = lazy(() => import("./components/pages/Help"));
const Error = lazy(() => import("./components/pages/Error"));

function App() {
  return (
    <ScrollToTop>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/why-lime" element={<Whylime />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/advertise" element={<Advertise />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/help" element={<Help />} />
          </Route>
          <Route path="*" element={<Error />} />
        </Routes>
      </Suspense>
    </ScrollToTop>
  );
}

export default App;
