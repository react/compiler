function Component(props) {
  const items = [];
  const state = {i: 0};
  for (state.i = props.start; state.i < props.end; state.i++) {
    items.push(state.i);
  }
  return [items, state];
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
