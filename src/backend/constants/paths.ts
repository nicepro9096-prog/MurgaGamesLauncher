import { app } from 'electron'
import { existsSync, mkdirSync } from 'graceful-fs'
import { homedir } from 'os'
import { join, resolve } from 'path'
import { env } from 'process'
import { dirSync } from 'tmp'

let configFolder = app.getPath('appData')
// If we're running tests, we want a config folder independent of the normal
// user configuration
if (process.env.CI === 'e2e') {
  const testHome = process.env.HEROIC_TEST_HOME
  if (testHome) {
    configFolder = testHome
    mkdirSync(join(configFolder, 'heroic'), { recursive: true })
    mkdirSync(join(configFolder, 'userData'), { recursive: true })
    app.setPath('userData', join(configFolder, 'userData'))
    console.log(
      `CI is set to "e2e", storing Heroic config files in ${testHome}`
    )
  } else {
    const temp_dir = dirSync({ unsafeCleanup: true })
    console.log(
      `CI is set to "e2e", storing Heroic config files in ${temp_dir.name}`
    )
    configFolder = temp_dir.name
    mkdirSync(join(configFolder, 'heroic'))

    // Isolate Electron's userData as well. It holds the renderer localStorage
    // (language, session URLs, etc.) and the electron-store databases, so a
    // developer's local setup would otherwise leak into the tests.
    const userDataFolder = join(configFolder, 'userData')
    mkdirSync(userDataFolder)
    app.setPath('userData', userDataFolder)
  }
}

// MurgaGamesLauncher is a rebrand of Heroic Games Launcher, but it deliberately
// keeps using Heroic's data folders. Electron derives the `userData` path from
// the app name, and that folder holds the GOG/itch.io/Amazon store sessions,
// sideloaded games, game overrides, window state and the localStorage used for
// themes. Pin it to the historical location so upgrading from Heroic (or from
// an older MurgaGamesLauncher build) doesn't log users out or reset their
// settings.
const legacyUserDataFolders = [
  join(configFolder, 'heroic'),
  // Packaged Heroic builds used the product name for this path, which is a
  // different folder on case-sensitive filesystems (Linux/macOS).
  join(configFolder, 'Heroic')
]
if (
  process.env.NODE_ENV !== 'test' &&
  process.env.CI !== 'e2e' &&
  typeof app.setPath === 'function'
) {
  const userDataFolder =
    legacyUserDataFolders.find((folder) => existsSync(folder)) ??
    legacyUserDataFolders[0]
  app.setPath('userData', userDataFolder)
}

export const flatpakHome = env.XDG_DATA_HOME?.replace('/data', '') || homedir()
export const userHome = homedir()

// The folder names below are part of the on-disk format and are intentionally
// not rebranded, otherwise existing configs, themes and game installs would be
// lost.
export const appFolder = join(configFolder, 'heroic')
export const userDataPath = app.getPath('userData')
export const toolsPath = join(appFolder, 'tools')
export const runtimePath = join(toolsPath, 'runtimes')
export const defaultUmuPath = join(runtimePath, 'umu', 'umu_run.py')
export const configPath = join(appFolder, 'config.json')
export const gamesConfigPath = join(appFolder, 'GamesConfig')
export const heroicIconFolder = join(appFolder, 'icons')
export const heroicInstallPath = join(userHome, 'Games', 'Heroic')
export const defaultWinePrefixDir = join(
  userHome,
  'Games',
  'Heroic',
  'Prefixes'
)
export const sharedWinePrefix = join(defaultWinePrefixDir, 'shared')
export const defaultWinePrefix = join(defaultWinePrefixDir, 'default')

export const publicDir = resolve(
  __dirname,
  '..',
  app.isPackaged || process.env.CI === 'e2e' ? '' : '../public'
)

// Built preload scripts live next to the main process bundle
// (`build/preload/`). The webview preload is built from
// `src/webviewPreload/index.ts` — see `electron.vite.config.ts`.
const preloadDir = resolve(__dirname, '..', 'preload')

export const mainPreloadPath = join(preloadDir, 'index.js')

export const fakeEpicExePath = fixAsarPath(
  join(publicDir, 'bin', 'x64', 'win32', 'EpicGamesLauncher.exe')
)

export const galaxyCommunicationExePath = fixAsarPath(
  join(publicDir, 'bin', 'x64', 'win32', 'GalaxyCommunication.exe')
)

export const webviewPreloadPath = fixAsarPath(
  join('file://', preloadDir, 'webviewPreload.js')
)

/**
 * Fix path for packed files with asar, else will do nothing.
 * @param origin  original path
 * @returns fixed path
 */
export function fixAsarPath(origin: string): string {
  if (!origin.includes('app.asar.unpacked')) {
    return origin.replace('app.asar', 'app.asar.unpacked')
  }
  return origin
}

export const windowIcon = fixAsarPath(join(publicDir, 'icon.png'))
