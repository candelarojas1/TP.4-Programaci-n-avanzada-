const Card = (launch) => `
  <div class="card">
    <a href="#/launch/${launch.id}">
      <img src="${launch.links.patch.small}" alt="${launch.name}">
      <h2>${launch.name}</h2>
    </a>
  </div>
`;

export default Card;