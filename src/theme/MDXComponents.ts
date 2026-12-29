import MDXComponents from '@theme-original/MDXComponents';
import Change from '../components/Change';
import Playground from '../components/Playground';
import { VERSION, VERSION_LABEL } from '../version';

/** Pages can use these without importing them. */
export default {
  ...MDXComponents,
  Change,
  Playground,
  CurrentVersion: () =>
    VERSION ? `These docs describe T3X ${VERSION}.` : `${VERSION_LABEL}. These docs follow the current code.`,
};
