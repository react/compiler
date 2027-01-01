function Component({kind, label}) {
  const render = () => {
    switch (kind) {
      case 'div':
        return <div>{renderLabel()}</div>;
      default:
        return <p>{renderLabel()}</p>;
    }

    // This is unreachable from a control-flow perspective, but it gets hoisted
    function renderLabel() {
      return <span>{label}</span>;
    }
  };
  return render();
}
