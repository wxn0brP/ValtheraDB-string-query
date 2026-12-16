import { VQuery } from "@wxn0brp/db-core/types/query";
import { ValtheraQuery } from "../../types.js";
export declare const COLLECTION_SRC = "`[^`]+`|\"[^\"]+\"|[\\w/]+";
export declare const FIELD_SRC = "(?:`[^`]+`|\"[^\"]+\"|[\\w/]+)(?:\\.(?:`[^`]+`|\"[^\"]+\"|[\\w/]+))*";
export declare function parseReturn(method: string, collection?: string, query?: VQuery): ValtheraQuery;
export declare function isQuotedValue(str: string): boolean;
export declare function isNumericLiteral(str: string): boolean;
/** SQL literal: NULL, TRUE/FALSE, quoted string or number. */
export declare function parseLiteral(value: string | null | undefined): any;
export declare function unquoteValue(str: string): string;
export declare function parseListLiteral(value: string): any[];
/** Split on a single-char separator, ignoring separators inside quotes. */
export declare function splitOutsideQuotes(input: string, separator: string): string[];
export declare function parseAssignmentPairs(setString: string): {
    key: string;
    value: string;
}[];
/** SET assignments, mapping `field = field + n` to core $inc/$dec. */
export declare function parseUpdateSet(setString: string): Record<string, any>;
export declare function parseSet(setString: string): {
    [k: string]: any;
};
export declare function stripSqlComments(input: string): string;
export declare function normalizeQuery(query: string): string;
export declare function assertBalancedQuotes(input: string): void;
export declare function splitSqlStatements(input: string): string[];
export declare function removeQuotes(str: string): string;
/** Strip surrounding identifier quotes (backticks or double quotes). */
export declare function stripIdentQuotes(str: string): string;
/** Field names core filters out as prototype pollution hazards. */
export declare function isUnsafeKey(key: string): boolean;
/** Reject field names that core would silently ignore. */
export declare function assertSafeFieldPath(value: string, context?: string): void;
/** Last field in a path: `users`.`id` -> id */
export declare function lastPathPart(value: string): string;
/** Field path without the document/collection qualifier: `users`.`id` -> id */
export declare function normalizeFieldPath(value: string, collection?: string): string;
export declare function parseNum(str: string | null): any;
