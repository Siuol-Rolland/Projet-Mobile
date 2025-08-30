const fetchPOIs = async (bbox, amenities = ['restaurant', 'cafe', 'fuel']) => {
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"~"${amenities.join('|')}"](${bbox.join(',')});
    );
    out body;
  `;
  const url = 'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query);

  const response = await fetch(url);
  if (!response.ok) throw new Error('Erreur Overpass API');
  const data = await response.json();
  return data.elements; // tableau de POI
};

export default { fetchPOIs }; 