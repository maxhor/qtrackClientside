import { useState, useEffect } from 'react';

let selectedRow;
let globalState = {};
let listeners = {};
let actions = {};


export const useGlobalState = (slice,shouldListen = true) => {
  const rerender = useState(globalState[slice])[1];
  if(slice == 'navbarvisible') 
    selectedRow=-1;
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

export const initGlobalState = (slice,initialValue) => {
  globalState[slice] = initialValue;
 actions[slice] = (param) =>{globalState[slice] = param;
   if (slice == 'navbarvisible') 
    selectedRow=-1;
   for (const listener of listeners[slice]) {
      listener(globalState[slice]);
    }
 }
/*
 actions['resultset'] = (rono) =>{globalState['resultset'] = rono;
   for (const listener of listeners['resultset']) {
      listener(globalState['resultset']);
                                 console.log('setrow')}
 actions['visibledataform'] = (index) =>{globalState['visibledataform'] = index;
   for (const listener of listeners['visibledataform']) {
      listener(globalState['visibledataform']);
    }}

  actions['hoofdmenu_visible'] = (vis_flag) =>{globalState['hoofdmenu_visible'] = vis_flag;
   for (const listener of listeners['visibledataform']) {
      listener(globalState['hoofdmenu_visible']);
    }
*/
  
  
 
};





