// @compilationMode:"infer"
// All three callbacks can be outlined: each enum is visible from where its
// callback ends up.
enum ModuleKind {
  Selected = 'selected',
}

function createList() {
  enum OuterKind {
    Selected = 'selected',
  }

  function List(props: {items: string[]}) {
    return (
      <div>
        {props.items.map(item => (item === OuterKind.Selected ? 'c' : 'd'))}
        {props.items.map(item => {
          enum OwnKind {
            Selected = 'selected',
          }
          return item === OwnKind.Selected ? 'e' : 'f';
        })}
      </div>
    );
  }
  return List;
}

const List = createList();

const Component = (props: {items: string[]}) => {
  return (
    <div>
      <List items={props.items} />
      {props.items.map(item => (item === ModuleKind.Selected ? 'a' : 'b'))}
    </div>
  );
};

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{items: ['selected', 'other']}],
  sequentialRenders: [
    {items: ['selected', 'other']},
    {items: ['selected', 'other']},
    {items: ['other']},
  ],
};
