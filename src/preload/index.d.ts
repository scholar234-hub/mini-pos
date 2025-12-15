declare global {
  interface PreloadAPI {
    ipcRenderer: {
      invoke: <T = unknown>(channel: string, ...args: unknown[]) => Promise<T>
      send: (channel: string, ...args: unknown[]) => void
      on: (channel: string, listener: (...args: unknown[]) => void) => void
      removeAllListeners: (channel: string) => void
    }
  }
  interface Window {
    electron: PreloadAPI
  }
}
