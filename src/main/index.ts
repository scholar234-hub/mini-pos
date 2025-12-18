import 'reflect-metadata'
import { app, shell, BrowserWindow } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { createDataSource } from './db/data-source'
import { seedFromJson } from './db/seeder'
import { createIPCHandler } from 'trpc-electron/main'
import { appRouter } from './router'
import { setDataSource, AppDataSource } from './datasource-manager'

export { getDataSource } from './datasource-manager'

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    console.log('Window ready-to-show')
    mainWindow.show()
  })

  createIPCHandler({ router: appRouter, windows: [mainWindow] })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// Fixed: DB first, IPC handlers next, window last
app.whenReady().then(async () => {
  console.log('App ready, starting DB init')


  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // Initialize DB FIRST
  try {
      console.log('Initializing DataSource...')
      const ds = createDataSource(join(app.getPath('userData'), 'pos.sqlite'))
      await ds.initialize()
      setDataSource(ds)
      
      // Cleanup removed tables
      const queryRunner = ds.createQueryRunner();
      await queryRunner.query('DROP TABLE IF EXISTS purchase_order_item');
      await queryRunner.query('DROP TABLE IF EXISTS purchase_order');
      await queryRunner.release();

      console.log('Synchronizing database...')
      await ds.synchronize()
      
      console.log('Seeding database...')
      await seedFromJson(ds)

      if (!is.dev) {
        console.log('Running migrations...')
        await ds.runMigrations()
      }

      console.log('DB initialized successfully')
  } catch (err) {
    console.error('DB init failed:', err)
    // Create window anyway for error display
  }

  console.log('Creating window after DB ready')
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', async () => {
  if (AppDataSource && AppDataSource.isInitialized) {
    await AppDataSource.destroy()
  }
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
