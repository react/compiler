function Component(props) {
  const items = [];
  for (let i = 0; i < props.count; props.fast ? (i += 2) : i++) {
    items.push(i);
  }
  return items;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 4, fast: false}],
  sequentialRenders: [
    {count: 4, fast: false},
    {count: 4, fast: false},
    {count: 4, fast: true},
    {count: 7, fast: true},
    {count: 0, fast: true},
  ],
};
