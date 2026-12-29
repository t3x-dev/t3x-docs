import type { ReactNode } from 'react';

interface ChangeProps {
  name: string;
  /** The value before. Leave it out for a new value. */
  was?: string;
  /** The value after. Leave it out for a removed value. */
  now?: string;
}

/** One changed value, in the same colors as the app. */
export default function Change({ name, was, now }: ChangeProps): ReactNode {
  return (
    <p className="change">
      <span>{name}</span>
      <span>
        {was && <del>{was}</del>}
        {was && now && <span aria-hidden="true"> → </span>}
        {now && <ins>{now}</ins>}
      </span>
    </p>
  );
}
