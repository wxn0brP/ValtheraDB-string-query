export const COLLECTION_SRC = '`[^`]+`|"[^"]+"|[\\w/]+';
const UNSAFE_KEYS = new Set([
    "__proto__",
    "constructor",
    "prototype",
]);
const FIELD_PART_SRC = '`[^`]+`|"[^"]+"|[\\w/]+';
export const FIELD_SRC = `(?:${FIELD_PART_SRC})(?:\\.(?:${FIELD_PART_SRC}))*`;
export function parseReturn(method, collection = "", query = {}) {
    if (collection)
        query.collection = collection;
    return {
        method,
        query,
    };
}
export function isQuotedValue(str) {
    const trimmed = str.trim();
    if (trimmed.length < 2)
        return false;
    const quote = trimmed[0];
    return ((quote === "'" || quote === '"' || quote === "`") &&
        trimmed[trimmed.length - 1] === quote);
}
export function parseSet(setString) {
    return Object.fromEntries(setString.split(/\s*,\s*/).map(pair => {
        const [key, value] = pair.split(/\s*=\s*/);
        let parsedValue = value;
        if (typeof value === "string" &&
            !isQuotedValue(value) &&
            value.trim().toUpperCase() === "NULL")
            parsedValue = null;
        else if (!Number.isNaN(+value))
            parsedValue = +value;
        else
            parsedValue = removeQuotes(value);
        const cleanKey = removeQuotes(key);
        assertSafeFieldPath(cleanKey, "SET field");
        return [
            cleanKey,
            parsedValue,
        ];
    }));
}
export function removeQuotes(str) {
    return str.replace(/^['"`]|['"`]$/g, "");
}
/** Strip surrounding identifier quotes (backticks or double quotes). */
export function stripIdentQuotes(str) {
    const trimmed = str.trim();
    if ((trimmed.startsWith("`") && trimmed.endsWith("`")) ||
        (trimmed.startsWith('"') && trimmed.endsWith('"')))
        return trimmed.slice(1, -1);
    return trimmed;
}
/** Split on a single-char separator, ignoring separators inside quotes. */
export function splitOutsideQuotes(input, separator) {
    const parts = [];
    let current = "";
    let quote;
    for (let i = 0; i < input.length; i++) {
        const char = input[i];
        if (quote) {
            current += char;
            if (char === quote && input[i - 1] !== "\\")
                quote = undefined;
        }
        else if (char === "`" || char === '"' || char === "'") {
            quote = char;
            current += char;
        }
        else if (char === separator) {
            parts.push(current.trim());
            current = "";
        }
        else {
            current += char;
        }
    }
    parts.push(current.trim());
    return parts;
}
/** Field names core filters out as prototype pollution hazards. */
export function isUnsafeKey(key) {
    return UNSAFE_KEYS.has(key);
}
/** Reject field names that core would silently ignore. */
export function assertSafeFieldPath(value, context = "field") {
    const parts = splitOutsideQuotes(value.trim(), ".").map(stripIdentQuotes);
    for (const part of parts) {
        if (isUnsafeKey(part))
            throw new Error(`Unsafe ${context} '${part}' is not allowed`);
    }
}
/** Last field in a path: `users`.`id` -> id */
export function lastPathPart(value) {
    const parts = splitOutsideQuotes(value.trim(), ".");
    return stripIdentQuotes(parts[parts.length - 1]);
}
/** Field path without the document/collection qualifier: `users`.`id` -> id */
export function normalizeFieldPath(value, collection) {
    const parts = splitOutsideQuotes(value.trim(), ".").map(stripIdentQuotes);
    if (collection &&
        parts.length > 1 &&
        parts[0] === collection &&
        parts[1] !== "*")
        parts.shift();
    return parts.join(".");
}
export function parseNum(str) {
    if (str === null)
        return null;
    return Number.isNaN(+str) ? str : +str;
}
//# sourceMappingURL=index.js.map