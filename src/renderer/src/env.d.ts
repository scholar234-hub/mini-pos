/// <reference types="vite/client" />
interface Window {
  electron: {
    ipcRenderer: {
      invoke: <T = unknown>(channel: string, payload?: unknown) => Promise<T>
      send: (channel: string, ...args: unknown[]) => void
      on: (channel: string, listener: (...args: unknown[]) => void) => void
      removeAllListeners: (channel: string) => void
    }
  }
}
