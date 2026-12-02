import { ErrorBoundary } from '@/components/error-boundary';
import IslandApp from '@/components/island-app';

function App() {
  return (
    <ErrorBoundary resetKey="island">
      <IslandApp />
    </ErrorBoundary>
  );
}

export default App;
