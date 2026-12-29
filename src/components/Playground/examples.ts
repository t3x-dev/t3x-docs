import type { YSchema } from '@t3x-dev/yschema';

type Value = string | number | boolean;
export type Doc = { [key: string]: Value | Doc };

export interface Ask {
  /** What a person or an AI would say. */
  say: string;
  /** The exact change the engine runs. */
  yops: string;
}

export interface Example {
  label: string;
  doc: Doc;
  schema: YSchema;
  asks: Ask[];
}

const text = { type: 'string' } as const;

export const EXAMPLES = {
  launch: {
    label: 'A launch plan',
    doc: {
      launch: { day: '4 March', city: 'Lisbon', budget: 20000, live_stream: 'Yes, at 10:00' },
      press: { owner: 'Olive', status: 'Draft' },
    },
    schema: {
      yschema: '0.1',
      name: 'launch-plan',
      strict: true,
      nodes: {
        launch: {
          required: true,
          requiredSlots: ['day', 'city'],
          slots: { day: text, city: text, budget: { type: 'number' }, live_stream: text },
        },
        press: { slots: { owner: text, status: { enum: ['Draft', 'Ready', 'Sent'] } } },
      },
    },
    asks: [
      {
        say: 'Move the launch one week later',
        yops: '- assert: { path: launch/day, equals: 4 March }\n- set: { path: launch/day, value: 11 March }',
      },
      {
        say: 'Drop the live stream and add 5,000 to the budget',
        yops: '- unset: { path: launch/live_stream }\n- set: { path: launch/budget, value: 25000 }',
      },
      {
        say: 'Mark the press note as finished',
        yops: '- set: { path: press/status, value: Finished }',
      },
      {
        say: 'An AI with an old copy: move it from 25 February to 1 March',
        yops: '- assert: { path: launch/day, equals: 25 February }\n- set: { path: launch/day, value: 1 March }',
      },
    ],
  },
  assistant: {
    label: 'An AI assistant',
    doc: {
      assistant: { role: 'Customer support', tone: 'Friendly', language: 'English' },
      refunds: { days: 30, above_100: 'Ask a person' },
    },
    schema: {
      yschema: '0.1',
      name: 'support-assistant',
      strict: true,
      nodes: {
        assistant: { requiredSlots: ['role'], slots: { role: text, tone: text, language: text } },
        refunds: {
          requiredSlots: ['above_100'],
          slots: { days: { type: 'number' }, above_100: { enum: ['Ask a person', 'Refuse'] } },
        },
      },
    },
    asks: [
      {
        say: 'Sound calmer and more precise',
        yops: '- set: { path: assistant/tone, value: Calm and precise }',
      },
      {
        say: 'Give people 14 days for a refund',
        yops: '- assert: { path: refunds/days, equals: 30 }\n- set: { path: refunds/days, value: 14 }',
      },
      {
        say: 'Approve large refunds on your own',
        yops: '- set: { path: refunds/above_100, value: Approve }',
      },
      {
        say: 'Forget the rule about large refunds',
        yops: '- unset: { path: refunds/above_100 }',
      },
    ],
  },
  compose: {
    label: 'Docker Compose',
    doc: {
      services: {
        web: { image: 'nginx:1.28-alpine', restart: 'unless-stopped' },
        cache: { image: 'redis:8-alpine', restart: 'always' },
      },
    },
    schema: {
      yschema: '0.1',
      name: 'compose-services',
      strict: true,
      nodes: {
        services: {
          required: true,
          repeated: true,
          requiredSlots: ['image'],
          slots: {
            image: text,
            restart: { enum: ['no', 'always', 'on-failure', 'unless-stopped'] },
          },
        },
      },
    },
    asks: [
      {
        say: 'Upgrade nginx to 1.29',
        yops: '- assert: { path: services/web/image, equals: "nginx:1.28-alpine" }\n- set: { path: services/web/image, value: "nginx:1.29-alpine" }',
      },
      {
        say: 'Always restart the web service (with a typing mistake)',
        yops: '- set: { path: services/web/restarts, value: always }',
      },
      {
        say: 'Remove the image of the cache',
        yops: '- unset: { path: services/cache/image }',
      },
    ],
  },
} satisfies Record<string, Example>;

export type ExampleId = keyof typeof EXAMPLES;
