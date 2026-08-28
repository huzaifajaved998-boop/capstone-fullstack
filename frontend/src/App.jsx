import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Projects from "./pages/Project";
import Skills from "./pages/Skills";
import Admin from "./pages/Admin";
import ThemeToggle from "./components/ThemeToggle";
import Queue from "./pages/Queue";

function App() {
  const path = window.location.pathname;

  let page;

  if (path === "/register") {
    page = <Register />;
  } else if (path === "/dashboard") {
    page = <Dashboard />;
  } else if (path === "/profile") {
    page = <Profile />;
  } else if (path === "/project") {
    page = <Projects />;
  } else if (path === "/skills") {
    page = <Skills />;
  } else if (path === "/admin") {
    page = <Admin />;
  } else if (path === "/queue") {
    page = <Queue />;
  } else {
    page = <Login />;
  }

  return (
    <>
      <ThemeToggle />
      {page}
    </>
  );
}

export default App;
