import { ipcLink } from 'trpc-electron/renderer'
import { AppRouter } from '../../main/router'
import { createTRPCProxyClient } from '@trpc/client';

export const client = createTRPCProxyClient<AppRouter>({
  links: [ipcLink()]
})
