function Component(props) {
  const sum = () => {
    let i;
    let total = 0;
    for (i = 0; i < props.count; i++) {
      total += i;
    }
    return total + i;
  };
  return <div onClick={sum}>{sum()}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 2}],
  sequentialRenders: [{count: 2}, {count: 2}, {count: 4}, {count: 0}],
};
