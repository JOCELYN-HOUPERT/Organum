import { serializePreset, parsePreset } from "./presets.js";

describe("serializePreset", () => {
    test("transforme un preset en texte JSON relisible", () => {
        const preset = {
            name: "Forêt la nuit",
            channels: [{ fileId: "abc123", volume: 40 }]
        };

        const json = serializePreset(preset);

        expect(typeof json).toBe("string");
        expect(JSON.parse(json)).toEqual(preset);
    });
});

describe("parsePreset", () => {
    test("relit un preset valide depuis du texte JSON", () => {
        const json = '{"name":"Taverne","channels":[{"fileId":"x1","volume":70}]}';

        const result = parsePreset(json);

        expect(result.valid).toBe(true);
        expect(result.preset.name).toBe("Taverne");
    });

    test("rejette un texte qui n'est pas du JSON", () => {
        const result = parsePreset("ceci n'est pas du json");

        expect(result.valid).toBe(false);
        expect(result.errors.length).toBeGreaterThan(0);
    });

    test("rejette un JSON valide mais mal structuré", () => {
        const result = parsePreset('{"channels":[]}');

        expect(result.valid).toBe(false);
    });
});

