import getData from "../utils/getData";
import Card from "../templates/Card";

const Home = async () => {
  const launches = await getData();
  return `
    <h1>🚀 SpaceX Launches</h1>
    <div class="grid">
      ${launches.slice(0, 12).map(launch => Card(launch)).join("")}
    </div>
  `;
};

export default Home;