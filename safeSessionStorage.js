/**
 * Safe Session Storage
 *
 * Handles safely fetching values from sessionStorage regardless if they exist
 * or not
 *
 * @author Chris Nasr <chris@ouroboroscoding.com>
 * @copyright Ouroboros Coding Inc.
 * @created 2026-12-01
 */
/**
 * Bool
 *
 * Fetches a value from session storage or returns the default if no value is
 * found. Assumes data is a boolean value
 *
 * @name bool
 * @access public
 * @param name The name of the session var to fetch
 * @param defaultReturn The value to return if the var is not found
 * @returns The boolean value found in storage
 */
export function bool(name, defaultReturn = false) {
    // Try to get the value
    let value;
    try {
        value = sessionStorage.getItem(name);
    }
    catch (err) {
        console.error(err);
        return defaultReturn;
    }
    // Return the default or convert the value to a boolean
    return value === null ? defaultReturn : (value === '' ? false : true);
}
/**
 * JSON
 *
 * Fetches a value from session storage or returns the default if no value is
 * found. Assumes data is stored in JSON
 *
 * @name json
 * @access public
 * @param name The name of the session var to fetch
 * @param defaultReturn The value to return if the var is not found
 * @returns The object or other JS value found in storage
 */
export function json(name, defaultReturn) {
    // Try to get the value
    let value;
    try {
        value = sessionStorage.getItem(name);
    }
    catch (err) {
        console.error(err);
        return defaultReturn;
    }
    // If there's no value, return the default
    if (value === null) {
        return defaultReturn;
    }
    // Try to parse the JSON
    try {
        return JSON.parse(value);
    }
    catch (err) {
        console.error(err);
        return defaultReturn;
    }
}
/**
 * String
 *
 * Fetches a value from session storage or returns the default if no value is
 * found
 *
 * @name string
 * @access public
 * @param name The name of the session var to fetch
 * @param defaultReturn The value to return if the var is not found
 * @returns The string found in storage
 */
export function string(name, defaultReturn) {
    // Try to get the value
    let value;
    try {
        value = sessionStorage.getItem(name);
    }
    catch (err) {
        console.error(err);
        return defaultReturn;
    }
    // Return the default or the value
    return value === null ? defaultReturn : value;
}
// Default export
const safeSessionStorage = { bool, json, string };
export default safeSessionStorage;
