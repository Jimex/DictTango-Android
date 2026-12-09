// Checks the coordinates the model gave and asks the app to show assets/map.html with them.
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v) => (typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN);

globalThis.dicttangoSkill = async (data) => {
  const place = text(data.place, 80);
  const lat = num(data.lat);
  const lon = num(data.lon);
  if (!place) return { error: "Pass the place's name in \"place\"." };
  if (!(lat >= -85 && lat <= 85) || !(lon >= -180 && lon <= 180)) {
    return { error: "\"lat\" must be a number from -85 to 85 and \"lon\" one from -180 to 180." };
  }
  const zoom = Math.round(Math.min(17, Math.max(2, Number.isFinite(num(data.zoom)) ? num(data.zoom) : 11)));
  const round = (v) => Math.round(v * 1e5) / 1e5;
  return {
    result: `Showed ${place} on a map at ${round(lat)}, ${round(lon)}.`,
    view: {
      type: "html-view",
      page: "map.html",
      title: place,
      aspectRatio: 1,
      data: { place, lat: round(lat), lon: round(lon), zoom, note: text(data.note, 160) },
    },
  };
};
