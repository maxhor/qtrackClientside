import {useGlobalState} from '../utils/useGlobalState.jsx'
import {useDataGlobal} from '../utils/useDataGlobal.jsx'
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';

import InputField from './InputField.jsx';
import { useEffect,useState } from 'react';
import ResultSet from './ResultSet.jsx';


export default function DataForm() {
  
 const data = useGlobalState();
 const [selectedRow, setSelectedRow] = useState(null);
 
 

const color = '#216bf3';

useEffect(() => {
    document.documentElement.style.setProperty('--page-color', color);
  }, []);



if(data){
console.log(data);
const renderArray = [];
let _size = 0;
let fieldName = '';
let bAutoFocus;
let focussed = false;

for(let i = 0;i<data.txnTablesData[1].colNames.length;i++){

   if(data.txnTablesData[1].colLength[i]>=0) _size = data.txnTablesData[1].colLength[i];
   else if (data.txnTablesData[1].colTypes[i]=='number') _size=4;
   else _size = null;
   bAutoFocus = false;
   fieldName = data.txnTablesData[1].colNames[i];
   if (!(focussed || data.txnTablesData[1].primKeyNames.includes(fieldName.toUpperCase)) && _size>0){
    focussed = true;
    bAutoFocus = true;
   }

   renderArray.push({
    fieldName: fieldName,
    autoFocus: bAutoFocus,
    name: data.txnTablesData[1].tbName+'_' + data.txnTablesData[1].colNames[i],
    value: data.txnTablesData[1].values[0] ? data.txnTablesData[1].values[0][i] : null,
    //size: data.txnTablesData[1].colLength[i] ? data.txnTablesData[1].colLength[i] : data.txnTablesData[1].colTypes[i]=='number' ? 8,
    size: _size,
    visible: data.txnTablesData[1].colIsVisible[i],
    type: data.txnTablesData[1].colTypes[i],
    style: data.txnTablesData[1].colTypes[i]=='number' ? {textAlign: "right"}: {textAlign: "left"},
  }
  );
}

console.log(renderArray.map((inputField) => <InputField {...inputField} />));
let j=1;


/*
   <form className = "content-grid">
      <h2 className ="grid-title">dit gaat over Pietje</h2>
    {renderArray.map((inputField) => <InputField key = {inputField.fieldName} {...inputField} />)}
     </form>
*/

  return (
    
    <>
   
    <div className="page">
         <ResultSet className ="result-set" selectedRow = {selectedRow} setSelectedRow = {setSelectedRow}></ResultSet>
      <Header/>
        <form className = "content-grid">
      <h2 className ="grid-title">dit gaat over Pietje</h2>
    {renderArray.map((inputField) => <InputField key = {inputField.fieldName} {...inputField} />)}
     </form>
   
     <Footer/>
    </div>
     </>
  
  );
}

}
