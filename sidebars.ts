import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Use T3X',
      collapsible: false,
      items: ['use/first-change', 'use/read-a-change', 'use/look-back', 'use/share', 'use/limits'],
    },
    {
      type: 'category',
      label: 'Connect your AI',
      collapsible: false,
      items: ['connect/chat-apps', 'connect/permissions', 'connect/agents'],
    },
    {
      type: 'category',
      label: 'For developers',
      collapsible: false,
      items: [
        'build/quickstart',
        {
          type: 'category',
          label: 'YOps',
          link: { type: 'doc', id: 'yops/index' },
          items: [
            'yops/operations',
            ...[
              'define',
              'drop',
              'rename',
              'set',
              'unset',
              'populate',
              'append',
              'move',
              'clone',
              'nest',
              'split',
              'fold',
              'merge',
              'sort',
              'unique',
              'pick',
              'omit',
              'assert',
            ].map((operation) => `yops/ops/${operation}`),
          ],
        },
        'build/schemas',
        'build/cli',
        'build/api',
        {
          type: 'category',
          label: 'Releases and security',
          link: { type: 'doc', id: 'release/index' },
          items: ['release/deployment', 'release/security', 'release/stability-policy'],
        },
      ],
    },
  ],
};

export default sidebars;
