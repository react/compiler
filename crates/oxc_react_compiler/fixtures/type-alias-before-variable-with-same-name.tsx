function Component(props: {item: string}) {
  type item = string;
  const {item} = props;
  return <div>{item}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{item: 'a'}],
  sequentialRenders: [{item: 'a'}, {item: 'a'}, {item: 'b'}],
};
