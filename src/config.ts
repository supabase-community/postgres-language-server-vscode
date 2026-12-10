import {
  type ConfigurationScope,
  WorkspaceConfiguration,
  type WorkspaceFolder,
  workspace,
} from "vscode";
import { logger } from "./logger";

/**
 * This function retrieves the workspace configuration under the "postgres-language-server" prefix.
 */
export const getFullConfig = (
  options: {
    scope?: ConfigurationScope;
  } = {}
): WorkspaceConfiguration => {
  return workspace.getConfiguration("postgres-language-server", options.scope);
};

/**
 * This function retrieves a setting under the "postgres-language-server" prefix from the workspace configuration.
 *
 * @param key The key of the setting to retrieve
 */
export const getConfig = <T>(
  key: string,
  options: {
    scope?: ConfigurationScope;
  } = {}
): T | undefined => {
  const value = workspace
    .getConfiguration("postgres-language-server", options.scope)
    .get<T>(key);

  logger.debug(`Setting '${key}': ${value}`);

  if (value === "" || value === null) {
    return undefined;
  }

  return value;
};

export const isEnabledForFolder = (folder: WorkspaceFolder): boolean => {
  return !!getConfig<boolean>("enabled", { scope: folder.uri });
};
