/**
 * presets.js
 *
 * Sauvegarde et chargement des ambiances sous forme de texte JSON.
 * La vérification de la structure est déléguée à validatePreset
 * (mixer-math.js) pour ne pas écrire deux fois la même règle.
 */

import { validatePreset } from "./mixer-math.js";

export function serializePreset(preset) {
    return JSON.stringify(preset, null, 2);
}

export function parsePreset(text) {
    let data;

    try {
        data = JSON.parse(text);
    } catch {
        return {
            valid: false,
            preset: null,
            errors: ["Le texte n'est pas du JSON valide"]
        };
    }

    const { valid, errors } = validatePreset(data);

    if (!valid) {
        return { valid: false, preset: null, errors };
    }

    return { valid: true, preset: data, errors: [] };
}
