import { useState, useEffect } from 'react';

let selectedRow;
let dataGlobal = {};
let listeners = [];
let actions = {};


export const useDataGlobal = (shouldListen = true) => {
  const rerender = useState(selectedRow)[1];

  const setSelectedRow = (rono) =>{selectedRow = rono;
    

    for (const listener of listeners) {
      listener(selectedRow);
    }
  };

  useEffect(() => {
    if (shouldListen) {
      listeners.push(rerender);
    }

    return () => {
      if (shouldListen) {
        listeners = listeners.filter(li => li !== rerender);
      }
    };
  }, [rerender, shouldListen]);

  return [selectedRow, setSelectedRow];
};

export const initDataGlobal = (userActions, initialState) => {
  if (initialState) {
    globalData = { ...globalData, ...initialState };
  }
  actions = { ...actions, ...userActions };
};



