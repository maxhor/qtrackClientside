

import { useEffect } from 'react';
import TableCell from './TableCell.jsx';
import { useGlobalState } from '../utils/useGlobalState.jsx';
import {useDataGlobal,initDataGlobal} from '../utils/useDataGlobal.jsx'
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";



export default function Draggable(props) {

 console.log(' draggable');
  
  const { width, containerRef, mounted } = useContainerWidth();

  const layout = [
    { i: "a", x: 0, y: 0, w: 1, h: 2, static: true },
    { i: "b", x: 1, y: 0, w: 3, h: 2, minW: 2, maxW: 4 },
    { i: "c", x: 4, y: 0, w: 1, h: 2 }
  ];

  return (
    <>
    <div >dit is de draggable</div>
    <div ref={containerRef}>
      {mounted && (
        <ReactGridLayout
          layout={layout}
          width={width}
          gridConfig={{ cols: 3, rowHeight: 30 }}
        >
          <div className = "drag" key="azz">axx</div>
          <div className = "dragg" key="b">b</div>
          <div div className = "draggg" key="c">c</div>
        </ReactGridLayout>
      )}
    </div>
    </>
  );
}