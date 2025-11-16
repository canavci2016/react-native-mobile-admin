import * as SecureStore from 'expo-secure-store';
import React, { createContext, use, useCallback, useEffect, useReducer, type PropsWithChildren } from 'react';

type UseStateHook<T> = [[boolean, T | null], (value: T | null) => void];

function useAsyncState<T>(
  initialValue: [boolean, T | null] = [true, null],
): UseStateHook<T> {
  return useReducer(
    (state: [boolean, T | null], action: T | null = null): [boolean, T | null] => [false, action],
    initialValue
  ) as UseStateHook<T>;
}

export function useStorageState(key: string): UseStateHook<string> {
  // Public
  const [state, setState] = useAsyncState<string>();

  // Get
  useEffect(() => {
    SecureStore.getItemAsync(key).then((value: string | null) => {
      setState(value);
    });
  }, [key]);

  // Set
  const setValue = useCallback(
    (value: string | null) => {
      setState(value);

      if (value == null) {
        SecureStore.deleteItemAsync(key);
      } else {
        SecureStore.setItemAsync(key, value);
      }
    },
    [key]
  );

  return [state, setValue];
}




const AuthContext = createContext<{
  signIn: (value: string) => void;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: (value: string) => null,
  signOut: () => null,
  session: null,
  isLoading: false,
});


export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error('useSession must be wrapped in a <SessionProvider />');
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState('session');

  const value = { signIn: (value: string) => { setSession(value); }, signOut: () => { setSession(null); }, session, isLoading };

  return (<AuthContext.Provider value={value}>{children}</AuthContext.Provider>);
}