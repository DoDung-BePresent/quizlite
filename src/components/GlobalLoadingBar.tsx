import { useEffect, useRef } from 'react';
import LoadingBar from 'react-top-loading-bar';
import type { LoadingBarRef } from 'react-top-loading-bar';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';

export const GlobalLoadingBar = () => {
  const ref = useRef<LoadingBarRef>(null);
  const isFetching = useIsFetching();
  const isMutating = useIsMutating();

  useEffect(() => {
    if (isFetching > 0 || isMutating > 0) {
      ref.current?.continuousStart();
    } else {
      ref.current?.complete();
    }
  }, [isFetching, isMutating]);

  return (
    <LoadingBar
      color='#1677ff'
      ref={ref}
      shadow={true}
    />
  );
};
