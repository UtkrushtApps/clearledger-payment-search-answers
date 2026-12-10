import { useEffect, useReducer, useRef } from 'react';
import { paymentSearchConstraints } from '@clearledger/shared';
import { searchPayments } from '../api/client';
import { featureReducer, initialFeatureState } from '../state/featureState';

export function useFeatureData(search: string): { state: typeof initialFeatureState | ReturnType<typeof featureReducer> } {
  const [state, dispatch] = useReducer(featureReducer, initialFeatureState);
  const requestSequence = useRef(0);

  useEffect(() => {
    const normalizedSearch = search.trim();
    const sequence = ++requestSequence.current;
    const controller = new AbortController();

    if (normalizedSearch.length < paymentSearchConstraints.minimumClientSearchLength) {
      dispatch({ type: 'reset' });
      return () => controller.abort();
    }

    dispatch({ type: 'started' });

    void searchPayments(
      {
        search: normalizedSearch,
        page: paymentSearchConstraints.defaultPage,
        limit: paymentSearchConstraints.defaultLimit
      },
      controller.signal
    )
      .then((result) => {
        if (sequence === requestSequence.current && !controller.signal.aborted) {
          dispatch({ type: 'succeeded', result });
        }
      })
      .catch((error: unknown) => {
        if (sequence !== requestSequence.current || controller.signal.aborted) return;
        dispatch({
          type: 'failed',
          message: error instanceof Error ? error.message : 'Search failed'
        });
      });

    return () => controller.abort();
  }, [search]);

  return { state };
}
