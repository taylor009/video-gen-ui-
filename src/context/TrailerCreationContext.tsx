import React, { createContext, useReducer, useContext, Dispatch } from 'react';
import {
  trailerReducer,
  initialTrailerState,
  TrailerAction,
} from '@/redux/videos/trailerReducer';

const TrailerCreationContext = createContext({
  state: initialTrailerState,
  dispatch: (() => null) as Dispatch<TrailerAction>,
});

export const useTrailerCreation = () => useContext(TrailerCreationContext);

export const TrailerCreationProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(trailerReducer, initialTrailerState);

  return (
    <TrailerCreationContext.Provider value={{ state, dispatch }}>
      {children}
    </TrailerCreationContext.Provider>
  );
};
