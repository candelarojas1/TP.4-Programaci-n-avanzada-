import Home from "../pages/Home";
import LaunchDetail from "../pages/LaunchDetail";

const routes = {
  "/": Home,
  "/launch/:id": LaunchDetail,
};

const router = async () => {
  const app = document.getElementById("app");
  const hash = location.hash.slice(1).toLowerCase() || "/";

  if (hash.startsWith("/launch/")) {
    const id = hash.split("/")[2];
    app.innerHTML = await LaunchDetail(id);
  } else {
    app.innerHTML = await routes[hash]();
  }
};

export default router;