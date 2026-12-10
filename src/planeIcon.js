const base = import.meta.env.BASE_URL;

// Plane icons live in public/icons/planes/<nation folder>/<plane id>.png
const NATION_DIR = {
	USA: "usa",
	Germany: "ger",
	USSR: "ussr",
	UK: "uk",
	Japan: "japan",
    China: "china",
};

export const planeIconSrc = (plane) =>
	`${base}icons/planes/${NATION_DIR[plane.country] ?? plane.country.toLowerCase().slice(0, 3)}/${plane.id}.png`;
