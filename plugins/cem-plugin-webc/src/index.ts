/**
 * SPDX-License-Identifier: MPL-2.0
 * Copyright (c) 2026 Allons-y Studio
 */

import pkgJson from "../package.json" with { type: "json" };

export { webcModuleCreation } from "./module-creation.js";
export type { WebcModuleCreationOptions } from "./module-creation.js";
export { webcPlugin, mergeRecord } from "./plugin.js";
export type { AnalyzerPlugin, WebcPluginOptions } from "./plugin.js";
export { extractClientScripts, virtualSource } from "./virtual.js";

/** Package version, read from `package.json`. */
export const VERSION = pkgJson.version;
