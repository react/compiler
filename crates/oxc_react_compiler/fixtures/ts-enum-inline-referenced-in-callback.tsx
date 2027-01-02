// The callbacks have to stay inside `Component`: at module scope, `Kind` is a
// different enum and `Size` doesn't exist.
enum Kind {
  Selected = 'module',
}

function Component(props: {items: string[]}) {
  enum Kind {
    Selected = 'selected',
  }
  enum Size {
    Small,
    Large,
  }

  const sizes = [0, 1].map(size => Size[size]);
  return (
    <div>
      {sizes}
      {props.items.map(item => (item === Kind.Selected ? 'yes' : 'no'))}
    </div>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{items: ['selected', 'module']}],
  sequentialRenders: [
    {items: ['selected', 'module']},
    {items: ['selected', 'module']},
    {items: ['module']},
  ],
};
