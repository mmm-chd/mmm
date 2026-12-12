
import { Container, Graphics } from "pixi.js";

function createRandom(seed = 82731) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function createFirefliesLayer({
  width = 960,
  height = 540,
  seed = 82731,
  count = 8,
} = {}) {
  const container = new Container();
  const random = createRandom(seed);
  const fireflies = [];

  for (let i = 0; i < count; i++) {
    const firefly = new Container();

    const outerGlow = new Graphics();
    outerGlow
      .rect(-5, -5, 10, 10)
      .fill({ color: 0xc9ed75, alpha: 0.15 });

    const innerGlow = new Graphics();
    innerGlow
      .rect(-3, -3, 6, 6)
      .fill({ color: 0xe6f59a, alpha: 0.35 });

    const core = new Graphics();
    core
      .rect(-1, -1, 3, 3)
      .fill(0xffffd0);

    firefly.addChild(outerGlow, innerGlow, core);

    const particle = {
      sprite: firefly,
      x: random() * width,
      y: 20 + random() * Math.max(1, height - 40),
      phase: random() * Math.PI * 2,
      speedX: 4 + random() * 8,
      speedY: 2 + random() * 5,
      pulseSpeed: 1 + random() * 1.5,
      direction: random() > 0.5 ? 1 : -1,
    };

    firefly.position.set(particle.x, particle.y);

    container.addChild(firefly);
    fireflies.push(particle);
  }

  function update(time) {
    for (const bug of fireflies) {
      const driftX =
        Math.sin(time * 0.45 + bug.phase) * bug.speedX;

      const driftY =
        Math.cos(time * 0.6 + bug.phase) * bug.speedY;

      bug.x +=
        Math.sin(time * 0.3 + bug.phase) *
        0.12 * bug.direction;

      bug.y += driftY * 0.016;

      const glow =
        0.5 +
        Math.sin(time * bug.pulseSpeed + bug.phase) * 0.5;

      bug.sprite.alpha = 0.35 + glow * 0.65;
      bug.sprite.scale.set(0.8 + glow * 0.35);

      bug.sprite.position.set(bug.x + driftX, bug.y);

      if (bug.y < 15) bug.y = height - 15;
      if (bug.y > height - 15) bug.y = 15;
      if (bug.x < 0) bug.x = width;
      if (bug.x > width) bug.x = 0;
    }
  }

  return { container, update };
}
