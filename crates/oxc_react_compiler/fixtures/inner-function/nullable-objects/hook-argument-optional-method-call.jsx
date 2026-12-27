import {useIdentity} from 'shared-runtime';

// `items?.[0].run` is only read when the closure is called, so an empty list must not throw
// while the cache guard is evaluated.
function Component({items}) {
  const run = useIdentity(() => items?.[0].run());
  return <button onClick={run}>{items?.length ?? 'none'}</button>;
}

const item = {
  run() {
    'use no memo';
    return 1;
  },
};

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{items: []}],
  sequentialRenders: [{items: []}, {items: null}, {items: [item]}, {items: [item]}, {items: []}],
};
