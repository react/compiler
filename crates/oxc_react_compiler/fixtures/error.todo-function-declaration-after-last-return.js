function Component({flag, label}) {
  if (flag) {
    return <div>{renderLabel()}</div>;
  } else {
    return <p>{renderLabel()}</p>;
  }

  // This is unreachable from a control-flow perspective, but it gets hoisted
  function renderLabel() {
    return <span>{label}</span>;
  }
}
