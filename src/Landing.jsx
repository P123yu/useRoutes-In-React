import { useRoutes } from "react-router-dom";
import Navbar from "./Navigation/Navbar";
import RoutePath from "./Navigation/RoutePath";

function Landing() {
  const routeElement = useRoutes(RoutePath);
  return (
    <div>
      <Navbar />
      {routeElement}
    </div>
  );
}

export default Landing;
