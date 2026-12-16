import { useState, useEffect } from 'react';

let selectedRow;
let globalState = {};
let listeners = {};
let actions = {};


export const useGlobalState = (slice,shouldListen = true) => {
  const rerender = useState(globalState[slice])[1];
  if (listeners[slice] == undefined) 
    listeners[slice]=[];

  

  useEffect(() => {
    if (shouldListen) {
      listeners[slice].push(rerender);
    }

    return () => {
      if (shouldListen) {
        listeners[slice] = listeners[slice].filter(li => li !== rerender);
      }
    };
  }, [rerender, shouldListen]);

  return [globalState[slice],actions[slice]];
};

export const initGlobalState = () => {
 actions['resultset'] = (rono) =>{globalState['resultset'] = rono;
   for (const listener of listeners['resultset']) {
      listener(globalState['resultset']);
    }
                                 console.log('setrow')}
 actions['visibledataform'] = (index) =>{globalState['visibledataform'] = index;
   for (const listener of listeners['visibledataform']) {
      listener(globalState['visibledataform']);
    }}

  if (!globalState['visibledataform']) globalState['visibledataform'] = '0';

};





