function Component(props: {label: string}) {
  type renderLabel = () => string;
  const label = renderLabel();
  function renderLabel() {
    return props.label;
  }
  return <div>{label}</div>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{label: 'a'}],
  sequentialRenders: [{label: 'a'}, {label: 'a'}, {label: 'b'}],
};
