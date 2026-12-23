// getTarget.js
// ============================================================================
// Target generation, pooling, and manipulation variables.
// Targets are fruit (from the registry) plus bomb/slow-mo hazards, all built
// on the shared sphere silhouette. Instances are pooled by a string key:
// a fruit id, or 'bomb' / 'slowmo'.
// Depends on: Entity, 3dModels, fruits, globalConfig, state
// ============================================================================

// All active targets
const targets = [];

// Pool target instances by pool key.
const targetPool = new Map();

const getTarget = (() => {

	const slowmoSpawner = makeSpawner({
		chance: 0.5,
		cooldownPerSpawn: 10000,
		maxSpawns: 1
	});

	const bombSpawner = makeSpawner({
		chance: 0.15,
		cooldownPerSpawn: 4000,
		maxSpawns: 1
	});

	let doubleStrong = false;
	const strongSpawner = makeSpawner({
		chance: 0.3,
		cooldownPerSpawn: 12000,
		maxSpawns: 1
	});

	const spinnerSpawner = makeSpawner({
		chance: 0.1,
		cooldownPerSpawn: 10000,
		maxSpawns: 1
	});

	// Cached array instances, no need to allocate every time.
	const axisOptions = [
		['x', 'y'],
		['y', 'z'],
		['z', 'x']
	];

	function makeFruitEntity(fruit) {
		const target = new Entity({ model: fruit.model, color: fruit.color, glossy: true });
		target.color = fruit.color;
		target.wireframe = false;
		target.juiceColor = fruit.juice;
		return target;
	}

	function makeBombEntity() {
		const target = new Entity({ model: BOMB_MODEL, color: BOMB_COLOR, glossy: false });
		target.color = BOMB_COLOR;
		target.wireframe = false;
		target.juiceColor = BOMB_FIRE_COLOR;
		return target;
	}

	function makeSlowmoEntity() {
		const target = new Entity({ model: SLOWMO_MODEL, color: BLUE, wireframe: true, glossy: false });
		target.color = BLUE;
		target.wireframe = true;
		target.juiceColor = SLOWMO_JUICE_COLOR;
		return target;
	}

	// Fetch a pooled target for `poolKey`, building one via `buildEntity` on a miss.
	function getTargetOfStyle(poolKey, buildEntity) {
		let pool = targetPool.get(poolKey);
		if (!pool) {
			pool = [];
			targetPool.set(poolKey, pool);
		}
		let target = pool.pop();
		if (!target) {
			target = buildEntity();
			target.poolKey = poolKey;
			// Properties that persist while an instance is pooled.
			target.hit = false;
			target.maxHealth = 0;
			target.health = 0;
		}
		return target;
	}

	return function getTarget() {
		if (doubleStrong && state.game.score <= doubleStrongEnableScore) {
			doubleStrong = false;
			// Spawner is reset automatically when game resets.
		} else if (!doubleStrong && state.game.score > doubleStrongEnableScore) {
			doubleStrong = true;
			strongSpawner.mutate({ maxSpawns: 2 });
		}

		// Target Parameters
		// --------------------------------
		let health = 1;
		const maxHealth = 3;
		let isBomb = false;
		let poolKey;
		let buildEntity;

		const spinner = state.game.cubeCount >= spinnerThreshold && isInGame() && spinnerSpawner.shouldSpawn();

		// Target Parameter Overrides
		// --------------------------------
		if (state.game.cubeCount >= bombThreshold && bombSpawner.shouldSpawn()) {
			isBomb = true;
			poolKey = 'bomb';
			buildEntity = makeBombEntity;
		}
		else if (state.game.cubeCount >= slowmoThreshold && slowmoSpawner.shouldSpawn()) {
			poolKey = 'slowmo';
			buildEntity = makeSlowmoEntity;
		}
		else {
			const fruit = pickOne(FRUITS);
			poolKey = fruit.id;
			buildEntity = () => makeFruitEntity(fruit);
			// Tough fruit take multiple hits; the juice-coloured rim telegraphs it.
			if (state.game.cubeCount >= strongThreshold && strongSpawner.shouldSpawn()) {
				health = 3;
			}
		}

		// Target Creation
		// --------------------------------
		const target = getTargetOfStyle(poolKey, buildEntity);
		target.isBomb = isBomb;
		target.hit = false;
		target.maxHealth = maxHealth;
		target.health = health;
		updateTargetHealth(target, 0);

		const spinSpeeds = [
			Math.random() * 0.1 - 0.05,
			Math.random() * 0.1 - 0.05
		];

		if (spinner) {
			// Ends up spinning a random axis
			spinSpeeds[0] = -0.25;
			spinSpeeds[1] = 0;
			target.rotateZ = random(0, TAU);
		}

		const axes = pickOne(axisOptions);

		spinSpeeds.forEach((spinSpeed, i) => {
			switch (axes[i]) {
				case 'x':
					target.rotateXD = spinSpeed;
					break;
				case 'y':
					target.rotateYD = spinSpeed;
					break;
				case 'z':
					target.rotateZD = spinSpeed;
					break;
			}
		});

		return target;
	}
})();


const updateTargetHealth = (target, healthDelta) => {
	target.health += healthDelta;
	// Only update stroke on non-wireframe targets.
	// The juice-coloured "glue" rim doubles as a damage/health indicator.
	if (!target.wireframe) {
		const strokeWidth = target.health - 1;
		const strokeColor = makeTargetGlueColor(target);
		for (let p of target.polys) {
			p.strokeWidth = strokeWidth;
			p.strokeColor = strokeColor;
		}
	}
};


const returnTarget = target => {
	target.reset();
	let pool = targetPool.get(target.poolKey);
	if (!pool) {
		pool = [];
		targetPool.set(target.poolKey, pool);
	}
	pool.push(target);
};


function resetAllTargets() {
	while (targets.length) {
		returnTarget(targets.pop());
	}
}
