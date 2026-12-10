

import { useEffect } from 'react';
import TableCell from './TableCell.jsx';
import { useGlobalState } from '../utils/useGlobalState.jsx';
import {useDataGlobal,initDataGlobal} from '../utils/useDataGlobal.jsx'
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";



export default function Draggable(props) {


  
  const { width, containerRef, mounted } = useContainerWidth();

  const layout = [
    { i: "a", x: 0, y: 0, w: 1, h: 2, static: true },
    { i: "b", x: 1, y: 0, w: 3, h: 2, minW: 2, maxW: 4 },
    { i: "c", x: 4, y: 0, w: 1, h: 2 }
  ];

  return (
    <div ref={containerRef}>
      {mounted && (
        <ReactGridLayout
          layout={layout}
          width={width}
          gridConfig={{ cols: 12, rowHeight: 30 }}
        >
          <div key="a">a</div>
          <div key="b">b</div>
          <div key="c">c</div>
        </ReactGridLayout>
      )}
    </div>
  );
}