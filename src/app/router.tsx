import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layout";
import { HomePage } from "../pages/Home/homepage";
import { ControlPage } from "../pages/Control/ControlPage";
import { ClientesPage } from "../pages/Clientes/ClientesPage";
import { ConfigPage } from "../pages/Configuracion/ConfigPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "control", element: <ControlPage /> },
      { path: "clientes", element: <ClientesPage /> },
      { path: "configuracion", element: <ConfigPage /> },
    ],
  },
]);
