function Component(props) {
  let i, j;
  const items = [];
  for (i = 0, j = props.count; i < j; i++, j--) {
    items.push(i + j * props.scale);
  }
  return [items, i, j];
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 4, scale: 2}],
  sequentialRenders: [
    {count: 4, scale: 2},
    {count: 4, scale: 2},
    {count: 5, scale: 2},
    {count: 5, scale: 3},
    {count: 0, scale: 3},
  ],
};
