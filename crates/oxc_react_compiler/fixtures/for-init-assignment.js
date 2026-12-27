function Component(props) {
  let i;
  const items = [];
  for (i = 0; i < props.count; i++) {
    items.push(i * props.scale);
  }
  return <div data-last={i}>{items}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 2, scale: 2}],
  sequentialRenders: [
    {count: 2, scale: 2},
    {count: 2, scale: 2},
    {count: 3, scale: 2},
    {count: 3, scale: 5},
    {count: 0, scale: 5},
  ],
};
