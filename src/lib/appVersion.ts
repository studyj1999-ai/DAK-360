/**
 * Single source of truth for the DAK 360 release number.
 * Matches the current entry in the Settings changelog and package.json.
 */
import pkg from "../../package.json";

export const APP_VERSION: string = pkg.version;
export const APP_VERSION_LABEL = `v${APP_VERSION.replace(/\.0$/, "")}`;
