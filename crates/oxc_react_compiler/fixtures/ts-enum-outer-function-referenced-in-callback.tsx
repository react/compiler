// @compilationMode:"infer"
function createLabel() {
  enum Kind {
    Selected = 'selected',
  }

  const Label = (props: {items: string[]}) => {
    return <div>{props.items.map(item => (item === Kind.Selected ? 'yes' : 'no'))}</div>;
  };
  return Label;
}

const Label = createLabel();

function Component(props: {items: string[]}) {
  return <Label items={props.items} />;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{items: ['selected', 'other']}],
  sequentialRenders: [
    {items: ['selected', 'other']},
    {items: ['selected', 'other']},
    {items: ['other']},
  ],
};
