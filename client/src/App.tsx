import Router from "./router/router";
import { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <Router />
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
}

export default App;