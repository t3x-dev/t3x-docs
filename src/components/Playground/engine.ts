import { applyYOps, parseYOpsYaml } from '@t3x-dev/yops';
import { type YSchema, validateTree } from '@t3x-dev/yschema';
import type { Doc } from './examples';

export type Outcome =
  | { kind: 'ready'; doc: Doc }
  | { kind: 'rule'; doc: Doc; message: string }
  | { kind: 'old' | 'failed'; message: string };

/** Runs one change through the published T3X packages: apply it, then check the result. */
export function tryChange(doc: Doc, yops: string, schema: YSchema): Outcome {
  try {
    const parsed = parseYOpsYaml(yops);
    if (!('ops' in parsed)) return { kind: 'failed', message: 'These steps are not complete yet.' };
    const applied = applyYOps(doc, parsed.ops);
    if (!applied.ok) {
      const { code, message } = applied.error;
      return { kind: code === 'ASSERTION_FAILED' ? 'old' : 'failed', message };
    }
    const next = applied.doc as Doc;
    const check = validateTree({ schema, tree: next });
    return check.ready
      ? { kind: 'ready', doc: next }
      : { kind: 'rule', doc: next, message: (check.errors[0] ?? check.gaps[0])?.message ?? 'The rules do not allow it.' };
  } catch (error) {
    return { kind: 'failed', message: error instanceof Error ? error.message : String(error) };
  }
}
