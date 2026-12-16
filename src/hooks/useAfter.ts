import {useEffect, useEffectEvent} from 'react';

export const useAfter = (
  delay: number,
  value: string | undefined,
  run: (value: string) => void,
) => {
  const finish = useEffectEvent(run);

  useEffect(() => {
    if (!value) {
      return undefined;
    }
    const timer = setTimeout(() => finish(value), delay);
    return () => clearTimeout(timer);
  }, [delay, value]);
};
