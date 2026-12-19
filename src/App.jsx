import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from 'react-router-dom';
//import {QueryClientProvider,QueryClient} from '@tanstack/react-query';
import Events from './components/Events/Events.jsx';
import DataForm from './components/Events/DataForm.jsx';
import DataContainer from './components/Events/DataContainer.jsx';
import {initGlobalState} from './components/utils/useGlobalState.jsx';
import EventDetails from './components/Events/EventDetails.jsx';
import NewEvent from './components/Events/NewEvent.jsx';
import EditEvent from './components/Events/EditEvent.jsx';
const router = createBrowserRouter([
  {
    path: '/init',
    element: <DataContainer />,
  }
  
  ,
  {
    path: '/getTxn',
    element: <DataContainer/>    
  }
  
  ,
  {
    path: '/getTxnEmpty',
    element: <DataContainer/>    
  }
  ,
  {
    path: '/events',
    element: <Events />,

    children: [
      {
        path: '/events/new',
        element: <NewEvent />,
      },
    ],
  },
  {
    path: '/events/:id',
    element: <EventDetails />,
    children: [
      {
        path: '/events/:id/edit',
        element: <EditEvent />,
      },
    ],
  },
]);

//const queryClient = new QueryClient();

function App() {
  console.log('stop1');
  initGlobalState('visibledataform',0);
   /*const [indexVisible,setIndexVisible] = useGlobalState('visibledataform',true);*/
   initGlobalState('navbarvisible',true);   
   initGlobalState('resultset',-1);
   /*const [resSetVis, setResSetVis] = useGlobalState('resultset',false);*/
  
  
  return <RouterProvider router={router} />;
}

export default App;
