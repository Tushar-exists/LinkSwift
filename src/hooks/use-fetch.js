import {useCallback, useRef, useState} from "react";

// Wraps an async call with its state. fn() resolves to the result, or undefined if it failed.
const useFetch = (cb, {initialLoading = false} = {}) => {
  const [state, setState] = useState({data: null, loading: initialLoading, error: null});
  const latest = useRef(cb);
  latest.current = cb;

  const fn = useCallback(async (...args) => {
    setState((s) => ({...s, loading: true, error: null}));
    try {
      const data = await latest.current(...args);
      setState({data, loading: false, error: null});
      return data ?? true;
    } catch (error) {
      setState((s) => ({...s, loading: false, error}));
    }
  }, []);

  return {...state, fn};
};

export default useFetch;
