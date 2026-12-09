
import '../CSS/resultset.css';
import { useEffect } from 'react';
import TableCell from './TableCell.jsx';
import { useGlobalState } from '../utils/useGlobalState.jsx';
import {useDataGlobal,initDataGlobal} from '../utils/useDataGlobal.jsx'

export default function ResultSet(props) {


const data = useGlobalState();

const [bShow,setBShow] = useDataGlobal();


const color = '#216bf3';

useEffect(() => {
    document.documentElement.style.setProperty('--page-color', color);
  }, []);

if (props.selectedRow!==null) return (
  <div ><img src={data.txnTablesData[1].tblIconResultSet}/></div>
);
if(data){
console.log(data);
const renderArray = [];
const tableHeader = [];
let rowItems=[];
const width = [];
let align ={};
let indColNames ;
let indResultSet ;
let tWidth=0;
let widthIsNulCount
let _size = 0;
let header='';
let rowToRender;

for(let j=0;j<data.txnTablesData[0].colNamesResultSet.length;j++){
  header = data.txnTablesData[0].colNamesResultSet[j];
  if (header.toUpperCase() !='ROWID'){
  
  indResultSet = data.txnTablesData[0].colNames.indexOf(header)
  tableHeader.push(header);
  if(data.txnTablesData[0].colWidthsResultSet[j] != null) width.push(data.txnTablesData[0].colWidthsResultSet[j]);
  else if (data.txnTablesData[0].colTypes[indResultSet]=='number') width.push(4);
  else if (data.txnTablesData[0].colTypes[indResultSet]=='date') width.push(12);
  else width.push(null);}

}


tWidth = width.reduce((total, thisSize) => {return total + thisSize});
tWidth = tWidth + 'em';
widthIsNulCount = width.reduce((total, value) => {
  if (value>0) return total + 1
  else return total ;
},0);

for(let i=0;i<tableHeader.length;i++){
  if(width[i] != null) width[i] =  width[i] +'em';
  else width[i] = "calc((100% - " + tWidth +")/ " + widthIsNulCount +")"  ;
}

for(let i = 0;i<data.txnTablesData[0].valuesResultSet.length;i++){
   for(let j=0;j<tableHeader.length;j++){
   
    indColNames = data.txnTablesData[0].colNames.indexOf(tableHeader[j]);
    indResultSet = data.txnTablesData[0].colNamesResultSet.indexOf(tableHeader[j]);
    if(data.txnTablesData[0].colAlignsResultSet[indResultSet] != null) align ={textAlign: data.txnTablesData[0].colAlignsResultSet[indResultSet]}
    else if (data.txnTablesData[0].colTypes[indColNames ]=='number') align = {textAlign: "right"}
    else align =  {textAlign: "left"}
    rowItems.push({
    
    //key: data.txnTablesData[0].tbName,
    value: data.txnTablesData[0].values[0] ? data.txnTablesData[0].valuesResultSet[i][indResultSet ] : null,
    style: align
  }
)
    
    
   }
   
   renderArray.push(rowItems);
   rowItems=[];

   console.log (tableHeader.map((title)=>{title}))
}

/*
<tr key={tbRow.id ?? rowIndex}>
          {tbRow.map((td, cellIndex) => (
            <TableCell key={td.id ?? cellIndex} style ={td.style}>
              {td.value}
            </TableCell>
          ))}
        </tr>
        */

  return (
    
  <div className = "result-set">
  <table style = {{ width: "100%", tableLayout: "fixed" }}>
   <colgroup>
      {width.map((width, i) => (
        <col key={i} style= {{ width }} />
      ))}
   </colgroup>

   <thead>
  <tr>
    {tableHeader.map((title, index) => (
      <th key={index} >{title}</th>
    ))}
  </tr>
  </thead>
 <tbody>
   
    {renderArray.map((tbRow, rowIndex) => (
  <tr
    key={rowIndex}
    onClick={() => props.setSelectedRow(rowIndex)}
    className={rowIndex === props.selectedRow ? 'selected' : undefined}
  >
    {tbRow.map((rowItem, cellIndex) => (
      <TableCell key={cellIndex} {...rowItem} />
    ))}
  </tr>
))}
  
 </tbody>
</table>
</div>
);
}     
}  

