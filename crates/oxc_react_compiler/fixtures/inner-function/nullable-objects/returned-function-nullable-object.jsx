import {useCallback} from 'react';

// A closure returned from a hook may never be called. Building it must not read `item.id` from a
// null `item`, and the closure for `null` must not be reused for an item without an `id`.
function useSave(item) {
  return useCallback(() => item.id, [item]);
}

// Listing `item.id` as a manual dependency reads it during render, so no null check is needed.
function useSaveManual(item) {
  return useCallback(() => item.id, [item.id]);
}

function Save({item}) {
  const save = useSave(item);
  return <button disabled={!item}>{callOrCatch(save)}</button>;
}

function SaveManual({item}) {
  const save = useSaveManual(item ?? {id: 'none'});
  return <button>{callOrCatch(save)}</button>;
}

function callOrCatch(fn) {
  'use no memo';
  try {
    return String(fn());
  } catch {
    return 'threw';
  }
}

function App({item}) {
  'use no memo';
  return (
    <>
      <Save item={item} />
      <SaveManual item={item} />
    </>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: App,
  params: [{item: null}],
  sequentialRenders: [
    {item: null},
    {item: {}},
    {item: null},
    {item: {id: 1}},
    {item: {id: 1}},
    {item: {id: 2}},
  ],
};
