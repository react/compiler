import {useEffect, useEffectEvent} from 'react';
import {useIdentity} from 'shared-runtime';

// A closure passed to a hook may run after render, or never. The cache guard must not throw
// when `response` is null, and must not reuse a closure created for `null` once `response` is
// an object without `feedback`: only the first one throws when it is called.
function CustomHook({response}) {
  const read = useIdentity(() => response.feedback);
  return <p>{callOrCatch(read)}</p>;
}

// The whole path is unproven, so every link is read with `?.`.
function NestedPath({response}) {
  const read = useIdentity(() => response.data.feedback);
  return <p>{callOrCatch(read)}</p>;
}

// Both reads share one null check.
function SharedBase({response}) {
  const read = useIdentity(() => [response.feedback, response.status].join());
  return <p>{callOrCatch(read)}</p>;
}

// `response?.` short-circuits where `.feedback` throws, so both bases are compared.
function OptionalChain({response}) {
  const read = useIdentity(() => response?.data.feedback);
  return <p>{callOrCatch(read)}</p>;
}

function BuiltInHooks({response}) {
  const onResponse = useEffectEvent(() => {
    console.log(response.feedback);
  });
  useEffect(() => {
    if (response) {
      onResponse();
    }
  }, [response]);
  return <p>{response ? 'done' : 'waiting'}</p>;
}

function callOrCatch(fn) {
  'use no memo';
  try {
    return String(fn());
  } catch {
    return 'threw';
  }
}

function App({response}) {
  'use no memo';
  return (
    <>
      <CustomHook response={response} />
      <NestedPath response={response} />
      <SharedBase response={response} />
      <OptionalChain response={response} />
      <BuiltInHooks response={response} />
    </>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: App,
  params: [{response: null}],
  sequentialRenders: [
    {response: null},
    {response: {}},
    {response: null},
    {response: {data: {}}},
    {response: {feedback: 'a', status: 1, data: {feedback: 'b'}}},
    {response: {feedback: 'a', status: 2, data: {feedback: 'b'}}},
    {response: undefined},
  ],
};
