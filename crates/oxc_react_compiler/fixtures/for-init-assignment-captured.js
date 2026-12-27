function Component(props) {
  let i;
  const read = () => i;
  const items = [];
  for (i = props.start; i < props.end; i++) {
    items.push(read() * 2);
  }
  return [items, read()];
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{start: 1, end: 3}],
  sequentialRenders: [
    {start: 1, end: 3},
    {start: 1, end: 3},
    {start: 2, end: 3},
    {start: 2, end: 6},
    {start: 6, end: 6},
  ],
};
