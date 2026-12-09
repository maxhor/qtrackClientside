import { useState, useEffect } from 'react';

let bShowGlobal;
let dataGlobal = {};
let listeners = [];
let actions = {};


export const useDataGlobal = (shouldListen = true) => {
  const setState = useState(dataGlobal)[1];

  const dispatch = (actionIdentifier, payload) => {
    const newState = actions[actionIdentifier](dataGlobal, payload);
    dataGlobal = { ...dataGlobal, ...newState };

    for (const listener of listeners) {
      listener(dataGlobal);
    }
  };

  useEffect(() => {
    if (shouldListen) {
      listeners.push(setState);
    }

    return () => {
      if (shouldListen) {
        listeners = listeners.filter(li => li !== setState);
      }
    };
  }, [setState, shouldListen]);

  return [bShowGlobal, resultSet_SetVisible];
};

export const initDataGlobal = (userActions, initialState) => {
  if (initialState) {
    globalData = { ...globalData, ...initialState };
  }
  actions = { ...actions, ...userActions };
};

const resultSet_SetVisible = (bShow) => bShowGlobal = bShow;

;

