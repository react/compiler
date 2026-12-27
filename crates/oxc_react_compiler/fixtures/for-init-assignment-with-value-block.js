function Component(props) {
  let i;
  const items = [];
  for (i = props.reverse ? props.count - 1 : (props.start ?? 0); i >= 0 && i < props.count; props.reverse ? i-- : i++) {
    items.push(i);
  }
  return <div data-last={i}>{items}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 3, reverse: false}],
  sequentialRenders: [
    {count: 3, reverse: false},
    {count: 3, reverse: false},
    {count: 3, reverse: true},
    {count: 4, reverse: true},
    {count: 4, reverse: false, start: 2},
    {count: 0, reverse: false},
  ],
};
