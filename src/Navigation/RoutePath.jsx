import Login from "../Component/Login";
import Register from "../Component/Register";
import UserDetails from "../Component/UserDetails";

const RoutePath = [
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/user", element: <UserDetails /> },
];

export default RoutePath;
