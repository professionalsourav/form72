import { createBrowserRouter } from "react-router-dom";
import Register from "./Register";
import App from "./App";
import Login from "./Login";
import Home from "./Home";
import MainComponent from "./MainComponent";

export const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <App/>,
            children: [
                // {path: "", element: <Register/>},
                // {path: "login", element: <Login/>},
                 {path: "home", element: <Home/>},
                 {path: "", element: <MainComponent/>}
            ]
        }
    ]
)