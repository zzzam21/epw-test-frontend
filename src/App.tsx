import './App.css'
// Contenido de la pagina
import CustomersPage from './pages/CustomersPage'
import DepartamentsPage from './pages/DepartamentsPage'
import TextMenuOptionPage from './pages/TextMenuOptionPage'
import AboutMePage from './pages/AboutMePage'
// Organizador de la interfaz
import MainLayout from './layouts/MainLayout'
// Contenedor del menu lateral
import SidebarMenu from './components/SidebarMenu'
import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import PrivateRoute from "./components/PrivateRoute";
import { useState } from 'react'
import { useMenu } from './hooks/useMenu'
import DashboardPage from './pages/DashboardPage'

function App() {
  const { user, logout } = useAuth();

  const [page, setPage] = useState("customers");

  const idRol = 1;

  const { menu, loading } = useMenu(idRol);

  function renderContent() {
    switch (page) {
      case "Customers":
        return <CustomersPage />;
      case "Departments":
        return <DepartamentsPage />;
      case "TMO":
        return <TextMenuOptionPage />;
      case "About Me":
        return <AboutMePage />;
      case "Dashboard":
        return <DashboardPage />;
      default:
        return <CustomersPage />;
    }
  }

  if (loading) return <p>Cargando menú...</p>;
  const sidebar = (
    <div>
      <SidebarMenu current={page} onChange={setPage} menuOptions={menu} />
      <div className="mt-6 border-t pt-4">
        <p className="text-xs text-gray-500 mb-2">Hola, {user?.username}</p>
        <button
          onClick={logout}
          className="text-sm text-red-600 hover:underline"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
  return (
    <PrivateRoute fallback={<LoginPage onSuccess={() => { }} />}>
      <MainLayout sidebar={sidebar} content={renderContent()} />
    </PrivateRoute>
  );
}

export default App
