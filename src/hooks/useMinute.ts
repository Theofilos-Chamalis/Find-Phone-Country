import {useEffect, useState} from 'react';

const CHECK_MS = 15_000;

export const useMinute = (): Date => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), CHECK_MS);
    return () => clearInterval(timer);
  }, []);

  return now;
};
