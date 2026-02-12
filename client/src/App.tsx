import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { messaging } from './firebase';
import { onMessage } from 'firebase/messaging';
import { toast, ToastContainer } from 'react-toastify';
import GlobalLoader from './components/GlobalLoader';

function App() {

  useEffect(() => {
    if (!messaging) return;

    // 1. Request Permission
    const requestPermission = async () => {
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          console.log('Notification permission granted.');
          // Optional: Get the FCM token here
        } else {
          console.warn('Permission denied');
        }
      } catch (error) {
        console.error('Error requesting permission:', error);
      }
    };

    requestPermission();

    // 2. Handle foreground messages
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log('Foreground message:', payload);

      if (!payload?.notification) return;

      toast.info(
        <div>
          <h4 className="font-bold">{payload?.notification?.title}</h4>
          <p className="text-sm">{payload?.notification?.body}</p>
        </div>,
        {
          position: 'top-right',
          autoClose: 5000,
          theme: 'light',
        }
      );
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <GlobalLoader />
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <AppRoutes />
          </main>
          <ToastContainer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
