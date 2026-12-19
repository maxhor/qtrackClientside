import {useState } from 'react';
import {initGlobal_DB_Data,getGlobalMenu} from '../utils/useGlobal_DB_Data.jsx';
import NavBar from './NavBar.jsx';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import DataForm from './DataForm.jsx';
import {useGlobalState,initGlobalState} from '../utils/useGlobalState.jsx';
import { useRef } from 'react';

export default function DataContainer() {
 

 const [bShowNavBar, setBShowNavBar] = useGlobalState('navbarvisible',true);
 

 /*const [resSetVis, setResSetVis] = useGlobalState('resultset',false);*/


 
let startXPos= useRef(-1);
const handleMouseDown = (event) => {

  if (event.pointerType !== 'mouse') return;
  const navbar = event.currentTarget.querySelector('.navbar');
  if (navbar?.contains(event.target)  || event.clientX < 120 ) {
   startXPos.current = event.clientX;
  /* event.currentTarget.setPointerCapture(event.pointerId);*/
  };

  
  
 
};

const handleMouseUp = (event) => {
  
   if (event.pointerType !== 'mouse') return;
   if (startXPos.current ==-1) return;
   if(startXPos.current - event.clientX >60 && bShowNavBar)  setBShowNavBar(false); 
   else  if(startXPos.current - event.clientX <-60 && !bShowNavBar)  setBShowNavBar(true); 
   startXPos.current=-1;
 
};

 
 let data = undefined;
 let menu = undefined;
 const itemRef = useRef(null);
 data = initGlobal_DB_Data();
 menu = getGlobalMenu()
 if (data){
 

return (
<div className={`grid-container${bShowNavBar ? '' : ' navbar-hidden'}`}
  onPointerDown={handleMouseDown}
  onPointerUp={handleMouseUp}
  onPointerCancel={handleMouseUp}
  > 
  
 {bShowNavBar &&<NavBar ref = {itemRef}  />}
  
    <DataForm key = "0"  />


  

</div>
)
}
}


{/*commented: {data.txnTablesData.map((txnTableData,index)=><DataForm key = {index}  index={indexVisible} />)}*/}