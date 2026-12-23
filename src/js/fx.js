// fx.js
// ============================================================================
// 2D "juice" effects: floating score popups, juice splats, and combo tracking.
// Rendered on the 2D canvas in the draw phase, in scene coordinates.
// Depends on: utils, globalConfig, state, actions (incrementScore at runtime)
// ============================================================================

/////////////////////
// Floating text   //
/////////////////////

const floatingTexts = [];

function spawnFloatingText(text, x, y, { color = '#ffffff', size = 30, life = 900, vy = -0.06 } = {}) {
	floatingTexts.push({ text, x, y, color, size, life, maxLife: life, vy });
}

function updateFloatingTexts(simTime) {
	for (let i = floatingTexts.length - 1; i >= 0; i--) {
		const t = floatingTexts[i];
		t.life -= simTime;
		t.y += t.vy * simTime;
		if (t.life <= 0) {
			floatingTexts.splice(i, 1);
		}
	}
}

function drawFloatingTexts(ctx) {
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	floatingTexts.forEach(t => {
		const progress = 1 - t.life / t.maxLife;
		const alpha = Math.min(1, (t.life / t.maxLife) * 1.8);
		const size = t.size * (1 + progress * 0.25);
		ctx.globalAlpha = alpha;
		ctx.font = `bold ${size.toFixed(1)}px Verdana, sans-serif`;
		ctx.lineWidth = 4;
		ctx.strokeStyle = 'rgba(0,0,0,0.55)';
		ctx.strokeText(t.text, t.x, t.y);
		ctx.fillStyle = t.color;
		ctx.fillText(t.text, t.x, t.y);
	});
	ctx.globalAlpha = 1;
}


/////////////////////
// Juice splats    //
/////////////////////

const juiceSplats = [];

function spawnJuiceSplat(x, y, color) {
	juiceSplats.push({
		x,
		y,
		r: random(14, 26),
		life: 850,
		maxLife: 850,
		color
	});
}

function updateJuiceSplats(simTime) {
	for (let i = juiceSplats.length - 1; i >= 0; i--) {
		const s = juiceSplats[i];
		s.life -= simTime;
		if (s.life <= 0) {
			juiceSplats.splice(i, 1);
		}
	}
}

// Drawn behind the fruit, as if splattered onto the backdrop.
function drawJuiceSplats(ctx) {
	juiceSplats.forEach(s => {
		ctx.globalAlpha = (s.life / s.maxLife) * 0.45;
		ctx.fillStyle = s.color;
		ctx.beginPath();
		ctx.arc(s.x, s.y, s.r, 0, TAU);
		ctx.fill();
	});
	ctx.globalAlpha = 1;
}


/////////////////////
// Combo tracking  //
/////////////////////

const comboState = { count: 0, timer: 0 };
// Time window (ms) in which consecutive slices chain into a combo.
const COMBO_WINDOW = 700;
const COMBO_MIN = 3;

// Called each time a fruit is fully sliced. Awards and advertises a combo when
// enough fruit are cut within the window.
function registerCombo(x, y) {
	comboState.count++;
	comboState.timer = COMBO_WINDOW;
	if (comboState.count >= COMBO_MIN) {
		const bonus = comboState.count;
		incrementScore(bonus);
		spawnFloatingText(`${comboState.count}x COMBO  +${bonus}`, x, y - 50, {
			color: '#ffd23f',
			size: 46,
			life: 1200,
			vy: -0.04
		});
	}
}

function updateCombo(simTime) {
	if (comboState.timer > 0) {
		comboState.timer -= simTime;
		if (comboState.timer <= 0) {
			comboState.timer = 0;
			comboState.count = 0;
		}
	}
}
