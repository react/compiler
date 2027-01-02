function Component(props: {count: number}) {
  type total = number;
  let total = props.count;
  const increment = () => {
    total += 1;
  };
  increment();
  return <div>{total}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{count: 1}],
  sequentialRenders: [{count: 1}, {count: 1}, {count: 2}],
};
