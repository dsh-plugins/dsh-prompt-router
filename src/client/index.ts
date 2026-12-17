import { createConfigClientPlugin } from '@dsh-plugin/dsh-config-api/client';

export const { name, inject, apply } = createConfigClientPlugin({
  id: 'dsh-prompt-router',
  packageName: '@dsh-plugin/dsh-prompt-router',
});
