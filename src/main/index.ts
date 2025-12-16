import 'reflect-metadata'
import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { DataSource } from 'typeorm'
import { createDataSource } from './db/data-source'
import {
  listMaterials,
  createMaterial,
  getMaterial,
  listMaterialCategories,
  updateMaterial,
  deleteSingleMaterial,
  deleteManyMaterials
} from './services/materialService'

export let AppDataSource: DataSource
export const getDataSource = (): DataSource => {
  if (!AppDataSource || !AppDataSource.isInitialized) {
    throw new Error('Data source not initialized')
  }
  return AppDataSource
}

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
    if (!AppDataSource || !AppDataSource.isInitialized) {
      console.log('Initializing DataSource...')
      AppDataSource = createDataSource(join(app.getPath('userData'), 'pos.sqlite'))
      await AppDataSource.initialize()

      if (!is.dev) {
        console.log('Running migrations...')
        await AppDataSource.synchronize()
        await AppDataSource.runMigrations()
      }

      console.log('DB initialized successfully')
    }
  } catch (err) {
    console.error('DB init failed:', err)
    // Create window anyway for error display
  }

  ipcMain.handle('materials:list', async () => {
    return listMaterials()
  })
  ipcMain.handle('materials:getOne', async (_event, id: string) => {
    return getMaterial(id)
  })
  ipcMain.handle('materials:create', async (_event, payload) => {
    return createMaterial(payload)
  })
  ipcMain.handle('material_category:list', async () => {
    return listMaterialCategories()
  })
  ipcMain.handle('updateMaterial:edit', async (_event, id, payload) => {
    return updateMaterial(id, payload)
  })
  ipcMain.handle('materials:deleteOne', async (_event, id: string) => {
    return deleteSingleMaterial(id)
  })
  ipcMain.handle('materials:deleteMany', async (_event, ids: string[]) => {
    return deleteManyMaterials(ids)
  })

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
