import { useState, useEffect } from 'react';


import { Query, useMutation,QueryClient, useQuery } from "@tanstack/react-query";

import {getData,getMenu} from './http.js';

const queryClient1 = new QueryClient();
const queryClient2 = new QueryClient();

let dataEdited = {};
let menu = {};


export const initGlobal_DB_Data = () => {
  
  const {data} = useQuery({
     queryKey: ['lala'],
     queryFn: getData},
  queryClient1);
  dataEdited = data;   
  return data;}

 export const getGlobalMenu = () => {
  
  const {data} = useQuery({
     queryKey: ['menu'],
     queryFn: getMenu},
  queryClient2);
  menu = data;   
  return data;}

  

 export const useGlobal_DB_Data = () => {
 return dataEdited;} 

 export const useGlobalMenu = () => {
 return menu;} 


 


export const GlobalUpdateFn = (name,value) =>
{
  let colName;
let break1 = name.indexOf("_");
const tbName = name.substr(0,break1);
name = name.substr(break1+1);
break1 = name.indexOf("_");
if(break1>0) {colName = name.substr(0,break1);
             rono = name.substr(break1+1);}
else        {colName = name;
            const rono = 0;}
const iTBname=dataEdited.txnTablesData.findIndex((txn) => txn.tbName.toUpperCase() == tbName.toUpperCase());
const iColName = dataEdited.txnTablesData[iTBname].colNames.findIndex((_colName) => _colName.toUpperCase() == colName.toUpperCase())            
dataEdited.txnTablesData[iTBname].colNames[iColName] = value;
}

