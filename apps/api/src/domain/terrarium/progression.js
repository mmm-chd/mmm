// Pure formation progression. A formation definition is developer-owned
// configuration: an explicit ordered event array plus its element inventory.
// Array position is the progression order; eventId is the stable identity.

const ELEMENT_TYPES = new Set(["growth", "one-time", "transient"]);
const ACTIONS = new Set(["reveal", "set_growth_stage"]);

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
      throw new TypeError(`Transient element ${element.id} cannot be required.`);
    }

    if (element.type === "one-time" && element.maxStage !== 1) {
      throw new TypeError(`One-time element ${element.id} must have maxStage 1.`);
    }

    elements.set(element.id, element);
  }

  return elements;
}

/** Resolved target stage for one event, validating its action. */
export function targetStageFor(event, element) {
  if (!ACTIONS.has(event.action)) {
    throw new TypeError(`Event ${event.eventId} has an unknown action.`);
  }

  if (event.action === "reveal") {
    if (element.maxStage !== 1) {
      throw new TypeError(
        `Event ${event.eventId} cannot reveal ${element.id} with maxStage ${element.maxStage}.`
      );
    }

    return element.maxStage;
  }

  if (
    !Number.isInteger(event.targetStage) ||
    event.targetStage < 1 ||
    event.targetStage > element.maxStage
  ) {
    throw new TypeError(
      `Event ${event.eventId} has an invalid targetStage for ${element.id}.`
    );
  }

  return event.targetStage;
}

export function assertFormationDefinition(definition) {
  const elements = elementMap(definition);

  if (!Array.isArray(definition.events)) {
    throw new TypeError("Formation definition requires an events array.");
  }

  const seen = new Set();
  const reached = new Map();

  definition.events.forEach((event, index) => {
    if (!event || typeof event.eventId !== "string" || event.eventId === "") {
      throw new TypeError(`Event ${index} needs a stable eventId.`);
    }

    if (seen.has(event.eventId)) {
      throw new TypeError(`Duplicate formation event: ${event.eventId}.`);
    }

    seen.add(event.eventId);

    if (event.required !== undefined && typeof event.required !== "boolean") {
      throw new TypeError(`Event ${event.eventId} has an invalid required flag.`);
    }

    const element = elements.get(event.elementId);

    if (!element) {
      throw new TypeError(
        `Event ${event.eventId} references an unknown element: ${event.elementId}.`
      );
    }

    const stage = targetStageFor(event, element);
    const previous = reached.get(element.id) ?? 0;

    if (stage <= previous) {
      throw new TypeError(
        `Event ${event.eventId} does not raise ${element.id} above stage ${previous}.`
      );
    }

    reached.set(element.id, stage);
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
 * Advance exactly one formation event, following array position.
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

  const elements = elementMap(definition);
  const stage = targetStageFor(event, elements.get(event.elementId));
  const next = {
    formationStep: current.formationStep + 1,
    elements: {
      ...current.elements,
      [event.elementId]: Math.max(current.elements[event.elementId], stage)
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
    if (element.required && current.elements[element.id] < element.maxStage) {
      return false;
    }
  }

  return true;
}
