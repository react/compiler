function Component(props) {
  const log = [];
  const items = [];
  let i = 0;
  for (log.push(props.label); i < props.count; i++) {
    items.push(i);
  }
  return [items, log];
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{label: 'a', count: 2}],
  sequentialRenders: [
    {label: 'a', count: 2},
    {label: 'a', count: 2},
    {label: 'b', count: 2},
    {label: 'b', count: 3},
    {label: 'b', count: 0},
  ],
};
