import {useEffect, useState} from 'react';

const CHECK_MS = 15_000;
const MINUTE_MS = 60_000;

const currentMinute = () => Math.floor(Date.now() / MINUTE_MS);

export const useMinute = (): Date => {
  const [minute, setMinute] = useState(currentMinute);

  useEffect(() => {
    const timer = setInterval(() => setMinute(currentMinute()), CHECK_MS);
    return () => clearInterval(timer);
  }, []);

  return new Date(minute * MINUTE_MS);
};
