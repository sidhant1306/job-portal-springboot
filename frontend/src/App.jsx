import './App.css'
import { Toaster } from "react-hot-toast";
import { Routing } from './routing/Routing';
import { useLocation } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell.jsx'

function App() {
  const location = useLocation()

    return (
        <>
            <Toaster />
            <AppShell>
              <div key={location.pathname} className="routeView">
                <Routing />
              </div>
            </AppShell>
        </>
    )
}

export default App
