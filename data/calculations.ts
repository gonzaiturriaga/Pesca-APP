export function scoreForHour(hour, waterId, species) {
  const base = (waterId.length * 7 + species.length * 5 + hour * 9) % 45;
  const evening = hour >= 18 ? 26 : hour <= 8 ? 18 : 8;
  return Math.min(96, 38 + base + evening);
}

export function recommendationForScore(score, species, water) {
  const bait = water?.topBaits?.[0] || "senal liviano";
  if (score > 78) return `Ventana fuerte para ${species}. Probar ${bait} cerca de cambios de profundidad o entradas de corriente.`;
  if (score > 62) return `Condiciones buenas. Mantener perfil discreto y alternar ${bait} con presentaciones mas pequenas.`;
  return "Ventana moderada. Conviene explorar accesos, revisar viento y guardar waypoint si encuentras actividad.";
}

export function estimateCatch(speciesName, scale, speciesCatalog) {
  const species = speciesCatalog.find((item) => item.name === speciesName) || speciesCatalog[0];
  const ranges = {
    "Trucha arcoiris": [28, 58],
    "Trucha cafe": [32, 68],
    "Salmon Chinook": [65, 112],
    Pejerrey: [18, 36],
    "Perca trucha": [22, 45]
  };
  const [min, max] = ranges[speciesName] || [25, 55];
  const lengthCm = randomInt(min, max);
  return {
    species: speciesName,
    lengthCm,
    weightKg: Math.max(0.1, Number((Math.pow(lengthCm, 3) * species.factor).toFixed(1))),
    confidence: scale ? randomFloat(0.77, 0.92) : randomFloat(0.48, 0.66),
    scaleWarning: !scale,
    model: "mock-vision-v1"
  };
}

export function mockConditions() {
  const moons = ["Nueva", "Creciente", "Llena", "Menguante"];
  return {
    temp: `${randomInt(8, 17)} C`,
    wind: `${randomInt(4, 28)} km/h`,
    moon: moons[randomInt(0, moons.length - 1)],
    pressure: `${randomInt(1004, 1022)} hPa`
  };
}

export function distanceKm(a, b) {
  const r = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function toRad(value) {
  return (value * Math.PI) / 180;
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFloat(min, max) {
  return Number((Math.random() * (max - min) + min).toFixed(3));
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
