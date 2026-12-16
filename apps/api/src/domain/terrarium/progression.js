// Pure formation progression. A formation definition is developer-owned
// configuration; this module never defines biome content.

const ELEMENT_TYPES = new Set(["growth", "one-time", "transient"]);

function elementMap(definition) {
  if (!definition || !Array.isArray(definition.elements)) {
    throw new TypeError("Formation definition requires an elements array.");
  }

  const elements = new Map();

  for (const element of definition.elements) {
    if (!element || typeof element.id !== "string" || element.id === "") {
      throw new TypeError("Every formation element needs an id.");
    }

    if (elements.has(element.id)) {
      throw new TypeError(`Duplicate formation element: ${element.id}.`);
    }

    if (!Number.isInteger(element.maxStage) || element.maxStage < 1) {
      throw new TypeError(`Element ${element.id} needs a positive maxStage.`);
    }

    // type is classification + client hint; these invariants keep it honest.
    if (element.type !== undefined && !ELEMENT_TYPES.has(element.type)) {
      throw new TypeError(`Element ${element.id} has an unknown type.`);
    }

    if (element.type === "transient" && element.required === true) {
      throw new TypeError(
        `Transient element ${element.id} cannot be required.`
      );
    }

    if (element.type === "one-time" && element.maxStage !== 1) {
      throw new TypeError(
        `One-time element ${element.id} must have maxStage 1.`
      );
    }

    elements.set(element.id, element);
  }

  return elements;
}

export function assertFormationDefinition(definition) {
  const elements = elementMap(definition);

  if (!Array.isArray(definition.events)) {
    throw new TypeError("Formation definition requires an events array.");
  }

  const reached = new Map();
  const lastStage = new Map();

  definition.events.forEach((event, index) => {
    const element = elements.get(event?.elementId);

    if (!element) {
      throw new TypeError(
        `Event ${index} references an unknown element: ${event?.elementId}.`
      );
    }

    if (
      !Number.isInteger(event.stage) ||
      event.stage < 1 ||
      event.stage > element.maxStage
    ) {
      throw new TypeError(`Event ${index} has an invalid stage.`);
    }

    const previous = lastStage.get(element.id) ?? 0;

    if (event.stage <= previous) {
      throw new TypeError(
        `Event ${index} does not raise ${element.id} above stage ${previous}.`
      );
    }

    lastStage.set(element.id, event.stage);
    reached.set(element.id, event.stage);
  });

  for (const element of elements.values()) {
    if (element.required && (reached.get(element.id) ?? 0) < element.maxStage) {
      throw new TypeError(
        `Required element ${element.id} never reaches its final stage.`
      );
    }
  }

  return definition;
}

export function formationLength(definition) {
  assertFormationDefinition(definition);

  return definition.events.length;
}

export function normalizeProgress(progress, definition) {
  const elements = elementMap(definition);
  const source = progress?.elements ?? {};
  const next = {};

  for (const element of elements.values()) {
    const stage = Number(source[element.id]);

    next[element.id] = Number.isInteger(stage)
      ? Math.min(element.maxStage, Math.max(0, stage))
      : 0;
  }

  const step = Number(progress?.formationStep);

  return {
    formationStep: Number.isInteger(step)
      ? Math.min(definition.events.length, Math.max(0, step))
      : 0,
    elements: next
  };
}

/**
 * Advance exactly one formation event.
 * Returns the unchanged progress once the formation is complete.
 */
export function applyFormationEvent(progress, definition) {
  assertFormationDefinition(definition);

  const current = normalizeProgress(progress, definition);
  const event = definition.events[current.formationStep] ?? null;

  if (!event) {
    return {
      progress: current,
      event: null,
      completed: isFullyFormed(current, definition)
    };
  }

  const next = {
    formationStep: current.formationStep + 1,
    elements: {
      ...current.elements,
      [event.elementId]: Math.max(
        current.elements[event.elementId],
        event.stage
      )
    }
  };

  return {
    progress: next,
    event,
    completed: isFullyFormed(next, definition)
  };
}

export function isFullyFormed(progress, definition) {
  const elements = elementMap(definition);
  const current = normalizeProgress(progress, definition);

  if (current.formationStep < (definition.events?.length ?? 0)) return false;

  for (const element of elements.values()) {
    if (
      element.required &&
      current.elements[element.id] < element.maxStage
    ) {
      return false;
    }
  }

  return true;
}
