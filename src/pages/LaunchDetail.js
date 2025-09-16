import getData from "../utils/getData";

const LaunchDetail = async (id) => {
  const launches = await getData();
  const launch = launches.find(l => l.id === id);

  return `
    <h1>${launch.name}</h1>
    <img src="${launch.links.patch.small}" alt="${launch.name}">
    <p><strong>Detalles:</strong> ${launch.details || "No disponible"}</p>
    <p><strong>Vuelo:</strong> ${launch.flight_number}</p>
    <p><strong>Fecha:</strong> ${new Date(launch.date_utc).toLocaleString()}</p>
    <p><strong>Fallas:</strong> ${launch.failures.length ? launch.failures.map(f => f.reason).join(", ") : "Ninguna"}</p>
    <a href="#/">⬅️ Volver</a>
  `;
};

export default LaunchDetail;