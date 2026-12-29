import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      items: [
        'start/overview',
        'start/what-is-t3x',
        'start/how-it-works',
        'start/examples',
        'start/compare',
      ],
    },
    {
      type: 'category',
      label: 'Use T3X',
      collapsible: false,
      items: ['use/first-change', 'use/read-a-change', 'use/look-back', 'use/share', 'use/limits'],
    },
    {
      type: 'category',
      label: 'Set it up',
      collapsible: false,
      items: [
        'build/quickstart',
        'connect/chat-apps',
        'connect/agents',
        'connect/permissions',
        'release/deployment',
      ],
    },
    {
      type: 'category',
      label: 'The parts',
      collapsible: false,
      items: [
        'parts/index',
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
        'parts/records',
        'build/cli',
        'build/api',
      ],
    },
    {
      type: 'category',
      label: 'Versions',
      collapsible: false,
      items: ['release/index', 'release/security'],
    },
  ],
};

export default sidebars;
