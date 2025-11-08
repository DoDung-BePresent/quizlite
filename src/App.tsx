/**
 * Components
 */
import { GlobalLoadingBar } from '@/components/GlobalLoadingBar';

/**
 * Routes
 */
import AppRouting from '@/routes/app-routing';

const App = () => {
  return (
    <>
      <GlobalLoadingBar />
      <AppRouting />
    </>
  );
};

export default App;
