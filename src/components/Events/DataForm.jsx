import {useGlobal_DB_Data} from '../utils/useGlobal_DB_Data.jsx';
import {useGlobalState} from '../utils/useGlobalState.jsx';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import InputField from './InputField.jsx';
import { useEffect,useState } from 'react';
import ResultSet from './ResultSet.jsx';
import Draggable from './Draggable.jsx';


export default function DataForm() {
  

const data = useGlobal_DB_Data();
 
 const [tbIndex,setIndexVisible] = useGlobalState('visibledataform');
 const [resultSetVisible, setResultSetVisible] = useGlobalState('resultset',true);
 let bShowResultSet = false;
 if(resultSetVisible==-1) bShowResultSet = true;


const color = '#216bf3';

useEffect(() => {
    document.documentElement.style.setProperty('--page-color', color);
  }, []);



if(data){

const renderArray = [];
let _size = 0;
let fieldName = '';
let bAutoFocus;
let focussed = false;

for(let i = 0;i<data.txnTablesData[tbIndex].colNames.length;i++){

   if(data.txnTablesData[tbIndex].colLength[i]>=0) _size = data.txnTablesData[tbIndex].colLength[i];
   else if (data.txnTablesData[tbIndex].colTypes[i]=='number') _size=4;
   else _size = null;
   bAutoFocus = false;
   fieldName = data.txnTablesData[tbIndex].colNames[i];
   if (!(focussed || data.txnTablesData[tbIndex].primKeyNames.includes(fieldName.toUpperCase)) && _size>0){
    focussed = true;
    bAutoFocus = true;
   }

   renderArray.push({
    fieldName: fieldName,
    autoFocus: bAutoFocus,
    name: data.txnTablesData[tbIndex].tbName+'_' + data.txnTablesData[tbIndex].colNames[i],
    value: data.txnTablesData[tbIndex].values[0] ? data.txnTablesData[tbIndex].values[0][i] : null,
    //size: data.txnTablesData[1].colLength[i] ? data.txnTablesData[1].colLength[i] : data.txnTablesData[1].colTypes[i]=='number' ? 8,
    size: _size,
    visible: data.txnTablesData[tbIndex].colIsVisible[i],
    type: data.txnTablesData[tbIndex].colTypes[i],
    style: data.txnTablesData[tbIndex].colTypes[i]=='number' ? {textAlign: "right"}: {textAlign: "left"},
  }
  );
}

console.log(renderArray.map((inputField) => <InputField {...inputField} />));
let j=1;


/*
    <ResultSet className ="result-set" selectedRow = {selectedRow} setSelectedRow = {setSelectedRow}></ResultSet>
*/

  return (
    
    <>
   
 <div className = "data-form" >   
  
     <Header/>    
{bShowResultSet &&<ResultSet className ="result-set" index = {tbIndex} ></ResultSet>}
        
        
          
   
        <form className = "content-grid">
      <h2 className ="grid-title">dit gaat over Pietje</h2>
    {/*  <Draggable >draggable</Draggable>*/}
    {renderArray.map((inputField) => <InputField key = {inputField.fieldName} {...inputField} />)}
     </form>

   
   <Footer/>
    </div>
     </>
  
  );
}

}
