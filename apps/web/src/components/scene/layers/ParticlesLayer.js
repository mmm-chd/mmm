
import { Container, Graphics } from "pixi.js";

function createRandom(seed = 38291) {
  let value = Math.abs(Math.floor(seed)) % 2147483647;
  if (!value) value = 1;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function createParticlesLayer({
  width = 960,
  height = 540,
  seed = 38291,
  count = 45,
} = {}) {
  const container = new Container();
  const random = createRandom(seed);
  const particles = [];

  for (let i = 0; i < count; i++) {
    const graphics = new Graphics();
    const size = random() > 0.8 ? 3 : 2;

    graphics
      .rect(0, 0, size, size)
      .fill(0xf4edbd);

    graphics.alpha = 0.3 + random() * 0.5;

    const particle = {
      sprite: graphics,
      x: random() * width,
      y: random() * height,
      speedY: 3 + random() * 8,
      drift: 3 + random() * 8,
      phase: random() * Math.PI * 2,
      twinkle: random() * 2 + 1,
      baseAlpha: graphics.alpha,
    };

    graphics.position.set(particle.x, particle.y);

    container.addChild(graphics);
    particles.push(particle);
  }

  function update(time) {
    for (const particle of particles) {
      particle.y -= particle.speedY * 0.016;

      const offsetX =
        Math.sin(time * 0.6 + particle.phase) *
        particle.drift;

      particle.sprite.position.set(
        particle.x + offsetX,
        particle.y
      );

      particle.sprite.alpha =
        particle.baseAlpha *
        (
          0.65 +
          Math.sin(time * particle.twinkle + particle.phase) * 0.35
        );

      if (particle.y < -10) {
        particle.y = height + 10;
        particle.x = random() * width;
      }
    }
  }

  return { container, update };
}
