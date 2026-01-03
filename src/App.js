// // import React, { useState } from 'react';
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Navigate,
// // } from 'react-router-dom';
// // import Home from './components/Home';
// // import Navbar from './components/Navbar';
// // import Destination from './components/Destination';
// // import FavoritesPage from './components/FavoritePage';
// // import Login from './components/Login';
// // import Signup from './components/Signup';

// // function App() {
// //   const [user, setUser] = useState(null); // store logged-in user

// //   // Optional: function to protect routes
// //   const ProtectedRoute = ({ children }) => {
// //     return user ? children : <Navigate to="/login" />;
// //   };

// //   return (
// //     <Router>
// //       <Navbar
// //         user={user}
// //         setUser={setUser}
// //       />

// //       <Routes>
// //         {/* Public Routes */}
// //         <Route
// //           path="/"
// //           element={<Home />}
// //         />
// //         <Route
// //           path="/login"
// //           element={<Login setUser={setUser} />}
// //         />
// //         <Route
// //           path="/signup"
// //           element={<Signup setUser={setUser} />}
// //         />

// //         {/* Protected Routes */}
// //         <Route
// //           path="/destinations"
// //           element={<Destination />}
// //         />
// //         <Route
// //           path="/favorites"
// //           element={
// //             <ProtectedRoute>
// //               <FavoritesPage username={user?.username || user} />
// //             </ProtectedRoute>
// //           }
// //         />

// //         {/* Fallback route: redirect unknown URLs to home */}
// //         <Route
// //           path="*"
// //           element={<Navigate to="/" />}
// //         />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;
// import React, { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from 'react-router-dom';
// import Home from './components/Home';
// import Navbar from './components/Navbar';
// import DestinationPage from './components/Destination';

// import FavoritesPage from './components/FavoritePage';
// import Login from './components/Login';
// import Signup from './components/Signup';

// function App() {
//   const [user, setUser] = useState(null);

//   return (
//     <Router>
//       <Navbar
//         user={user}
//         setUser={setUser}
//       />
//       <Routes>
//         <Route
//           path="/"
//           element={<Home />}
//         />
//         <Route
//           path="/login"
//           element={<Login setUser={setUser} />}
//         />
//         <Route
//           path="/signup"
//           element={<Signup setUser={setUser} />}
//         />
//         <Route
//           path="/destinations"
//           element={<DestinationPage user={user} />}
//         />

//         <Route
//           path="/favorites"
//           element={
//             user ? (
//               <FavoritesPage username={user.username} />
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />
//         <Route
//           path="*"
//           element={<Navigate to="/" />}
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// import React, { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from 'react-router-dom';
// import Home from './components/Home';
// import Navbar from './components/Navbar';
// import DestinationPage from './components/Destination';
// import FavoritesPage from './components/FavoritePage';
// import Login from './components/Login';
// import Signup from './components/Signup';
// import Footer from './components/Footer';
// // ✅ import your itinerary components
// import ItineraryForm from './components/ItineraryForm';
// import ItineraryDisplay from './components/ItineraryDisplay';

// function App() {
//   const [user, setUser] = useState(null);

//   return (
//     <Router>
//       <Navbar
//         user={user}
//         setUser={setUser}
//       />
//       <Routes>
//         <Route
//           path="/"
//           element={<Home />}
//         />
//         <Route
//           path="/login"
//           element={<Login setUser={setUser} />}
//         />
//         <Route
//           path="/signup"
//           element={<Signup setUser={setUser} />}
//         />
//         <Route
//           path="/destinations"
//           element={<DestinationPage user={user} />}
//         />

//         {/* ✅ Itineraries route shows the form directly */}
//         <Route
//           path="/itineraries"
//           element={
//             user ? <ItineraryForm user={user} /> : <Navigate to="/login" />
//           }
//         />
//         <Route
//           path="/itineraries/display"
//           element={
//             user ? <ItineraryDisplay user={user} /> : <Navigate to="/login" />
//           }
//         />

//         <Route
//           path="/favorites"
//           element={
//             user ? (
//               <FavoritesPage username={user.username} />
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />
//         <Route
//           path="*"
//           element={<Navigate to="/" />}
//         />
//       </Routes>
//       </Footer>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from 'react-router-dom';

// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './components/Home';
// import DestinationPage from './components/Destination';
// import FavoritesPage from './components/FavoritePage';
// import Login from './components/Login';
// import Signup from './components/Signup';
// import ItineraryForm from './components/ItineraryForm';
// import ItineraryDisplay from './components/ItineraryDisplay';

// function App() {
//   const [user, setUser] = useState(null);

//   return (
//     <Router>
//       {/* Navbar visible on all pages */}
//       <Navbar
//         user={user}
//         setUser={setUser}
//       />

//       {/* Main page content */}
//       <Routes>
//         <Route
//           path="/"
//           element={<Home />}
//         />
//         <Route
//           path="/login"
//           element={<Login setUser={setUser} />}
//         />
//         <Route
//           path="/signup"
//           element={<Signup setUser={setUser} />}
//         />
//         <Route
//           path="/destinations"
//           element={<DestinationPage user={user} />}
//         />

//         {/* Itineraries routes */}
//         <Route
//           path="/itineraries"
//           element={
//             user ? <ItineraryForm user={user} /> : <Navigate to="/login" />
//           }
//         />
//         <Route
//           path="/itineraries/display"
//           element={
//             user ? <ItineraryDisplay user={user} /> : <Navigate to="/login" />
//           }
//         />

//         {/* Favorites route */}
//         <Route
//           path="/favorites"
//           element={
//             user ? (
//               <FavoritesPage username={user.username} />
//             ) : (
//               <Navigate to="/login" />
//             )
//           }
//         />

//         {/* Fallback for unknown URLs */}
//         <Route
//           path="*"
//           element={<Navigate to="/" />}
//         />
//       </Routes>

//       {/* Footer visible on all pages */}
//       <Footer />
//     </Router>
//   );
// }

// export default App;

import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import DestinationPage from './components/Destination';
import FavoritesPage from './components/FavoritePage';
import Login from './components/Login';
import Signup from './components/Signup';
import ItineraryForm from './components/ItineraryForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import Reviews from './components/Reviews'; // ✅ Import Reviews component

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      {/* Navbar visible on all pages */}
      <Navbar
        user={user}
        setUser={setUser}
      />

      {/* Main page content */}
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />
        <Route
          path="/signup"
          element={<Signup setUser={setUser} />}
        />
        <Route
          path="/destinations"
          element={<DestinationPage user={user} />}
        />

        {/* Itineraries routes */}
        <Route
          path="/itineraries"
          element={
            user ? <ItineraryForm user={user} /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/itineraries/display"
          element={
            user ? <ItineraryDisplay user={user} /> : <Navigate to="/login" />
          }
        />

        {/* Favorites route */}
        <Route
          path="/favorites"
          element={
            user ? (
              <FavoritesPage username={user.username} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Reviews route */}
        <Route
          path="/reviews"
          element={<Reviews user={user} />} // pass user for login checks
        />

        {/* Fallback for unknown URLs */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>

      {/* Footer visible on all pages */}
      <Footer />
    </Router>
  );
}

export default App;
