import { contextBridge, ipcRenderer } from 'electron'
// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
const api = {
  ipcRenderer: {
    invoke: (...args: Parameters<typeof ipcRenderer.invoke>) => ipcRenderer.invoke(...args),
    send: (...args: Parameters<typeof ipcRenderer.send>) => ipcRenderer.send(...args),
    on: (...args: Parameters<typeof ipcRenderer.on>) => ipcRenderer.on(...args),
    removeAllListeners: (...args: Parameters<typeof ipcRenderer.removeAllListeners>) =>
      ipcRenderer.removeAllListeners(...args)
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = api
}
