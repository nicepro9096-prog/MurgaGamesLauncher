/**
 * MurgaGamesLauncher branding constants.
 *
 * This project is a rebrand of Heroic Games Launcher. Only user facing names
 * live here. Internal identifiers are intentionally left untouched so that
 * existing installs keep working:
 *
 *  - the `heroic://` protocol scheme (shortcuts, Epic/GOG/itch.io login
 *    redirects),
 *  - the `heroic` config/data folders (`appFolder`, `userData`),
 *  - theme ids/classes such as `heroicHexa` and `midnightMirage`,
 *  - legendaries / gogdl / nile data formats and the itch.io `heroic`
 *    collection name,
 *  - IPC handler names such as `getHeroicVersion`.
 *
 * Renaming any of the above would break store integrations, themes or
 * existing user data, so they must stay as they are.
 */

/** Name shown to the user (window title, about panel, installers, …). */
export const APP_DISPLAY_NAME = 'MurgaGamesLauncher'

/** Repository hosting releases for this rebrand. */
export const APP_REPOSITORY_URL =
  'https://github.com/nicepro9096-prog/MurgaGamesLauncher'

export const APP_RELEASES_URL = `${APP_REPOSITORY_URL}/releases`

/** GitHub API endpoint used for the in-app update/changelog checks. */
export const APP_RELEASES_API_URL =
  'https://api.github.com/repos/nicepro9096-prog/MurgaGamesLauncher/releases'

export const APP_ISSUES_URL = `${APP_REPOSITORY_URL}/issues/new/choose`
