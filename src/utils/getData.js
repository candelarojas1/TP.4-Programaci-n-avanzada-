const API = "https://api.spacexdata.com/v5/launches";

const getData = async () => {
  try {
    const res = await fetch(API);
    return await res.json();
  } catch (err) {
    console.error("Error al obtener datos:", err);
    return [];
  }
};

export default getData;