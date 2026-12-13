import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from 'react-router-dom';
//import {QueryClientProvider,QueryClient} from '@tanstack/react-query';
import Events from './components/Events/Events.jsx';
import DataForm from './components/Events/DataForm.jsx';
import DataContainer from './components/Events/DataContainer.jsx';
import Tryal1 from './components/Events/Tryal1.jsx';
import EventDetails from './components/Events/EventDetails.jsx';
import NewEvent from './components/Events/NewEvent.jsx';
import EditEvent from './components/Events/EditEvent.jsx';
const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/events" />,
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
    path: '/qq',
    element: <Tryal1/>    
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
  return <RouterProvider router={router} />;
}

export default App;
