// fruits.js
// ============================================================================
// Data-driven registry of slicing targets (fruit) plus the non-fruit hazards.
// Each fruit declares its own silhouette (radius/squash) and palette
// (body colour for the mesh, juice colour for splashes/particles).
// Add or tweak an entry here to change the fruit set — no other file needs edits.
// Depends on: 3dModels, utils, globalConfig
// ============================================================================

// Build each model once at load; models are shared across all pooled entities.
const FRUITS = [
	{ id: 'watermelon', label: 'Watermelon', color: { r: 0x36, g: 0x9b, b: 0x4a }, juice: '#e2374f', radius: 50, squash: 0.86 },
	{ id: 'orange',     label: 'Orange',     color: { r: 0xf4, g: 0x8c, b: 0x1f }, juice: '#ff9f1c', radius: 44, squash: 1 },
	{ id: 'apple',      label: 'Apple',      color: { r: 0xe0, g: 0x2f, b: 0x3c }, juice: '#ffd6a5', radius: 42, squash: 0.94 },
	{ id: 'lemon',      label: 'Lemon',      color: { r: 0xf2, g: 0xd2, b: 0x1e }, juice: '#fff35c', radius: 40, squash: 0.95 },
	{ id: 'kiwi',       label: 'Kiwi',       color: { r: 0x8b, g: 0x5a, b: 0x2b }, juice: '#8ed64b', radius: 38, squash: 1 },
	{ id: 'lime',       label: 'Lime',       color: { r: 0x86, g: 0xd1, b: 0x2b }, juice: '#c6f76a', radius: 36, squash: 1 },
	{ id: 'plum',       label: 'Plum',       color: { r: 0x8e, g: 0x3d, b: 0x9e }, juice: '#c77dff', radius: 38, squash: 1 },
	{ id: 'peach',      label: 'Peach',      color: { r: 0xf6, g: 0x9b, b: 0x8a }, juice: '#ffc9b3', radius: 42, squash: 0.96 }
].map(def => ({ ...def, model: makeSphereModel({ radius: def.radius, squash: def.squash }) }));

const FRUITS_BY_ID = FRUITS.reduce((map, fruit) => {
	map[fruit.id] = fruit;
	return map;
}, {});

// Non-fruit targets reuse the same sphere silhouette.
const BOMB_MODEL = makeSphereModel({ radius: 42 });
const SLOWMO_MODEL = makeSphereModel({ radius: 42 });
const BOMB_FIRE_COLOR = '#ff7b00';
const SLOWMO_JUICE_COLOR = '#7fdcff';
