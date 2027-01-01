function Component({flag, label}) {
  if (flag) {
    return <div>{label}</div>;
  } else {
    return <p>{label}</p>;
  }

  // Unlike a function declaration, this isn't hoisted, so it can be dropped
  const renderLabel = () => <span>{label}</span>;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{flag: true, label: 'a'}],
  sequentialRenders: [
    {flag: true, label: 'a'},
    {flag: true, label: 'b'},
    {flag: false, label: 'b'},
  ],
};
