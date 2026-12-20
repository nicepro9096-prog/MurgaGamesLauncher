import { app } from 'electron'

import { APP_DISPLAY_NAME } from 'common/branding'

// Imported first in main.ts, so this exits before anything creates config files or opens a window
if (process.argv.includes('--version') || process.argv.includes('-v')) {
  console.log(`${APP_DISPLAY_NAME} ${app.getVersion()}`)
  process.exit(0)
}
