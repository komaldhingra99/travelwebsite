import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="logo">
        <Link to="/">TrailBliss</Link>
      </div>

      {/* Center - Main links */}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/destinations">Destinations</Link>
        </li>
        <li>
          <Link to="/itineraries">Itineraries</Link>
        </li>
        <li>
          <Link to="/reviews">Reviews</Link>
        </li>
      </ul>

      {/* Right - Auth */}
      <div className="auth-section">
        {!user ? (
          <>
            <Link
              to="/login"
              className="auth-btn"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="auth-btn"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <div className="user-profile">
            <span className="username">Hello, {user.username}!</span>
            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../styles/Navbar.css';

// const Navbar = ({ user, setUser }) => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     setUser(null); // clear user state
//     navigate('/'); // redirect to Home
//   };

//   return (
//     <nav className="navigation-bar">
//       <div className="logo">
//         <Link to="/">TravelLogo</Link>
//       </div>

//       <ul className="nav-links">
//         {/* Common links (always visible) */}
//         <li>
//           <Link to="/">Home</Link>
//         </li>
//         <li>
//           <Link to="/destinations">Destinations</Link>
//         </li>
//         <li>
//           <Link to="/itineraries">Itineraries</Link>
//         </li>
//         <li>
//           <Link to="/reviews">Reviews</Link>
//         </li>

//         {/* Conditional links */}
//         {!user ? (
//           <>
//             <li>
//               <Link to="/login">Login</Link>
//             </li>
//             <li>
//               <Link to="/signup">Sign Up</Link>
//             </li>
//           </>
//         ) : (
//           <li className="user-profile">
//             <span className="username">Hello, {user.username}!</span>
//             <button
//               className="logout-btn"
//               onClick={handleLogout}
//             >
//               Logout
//             </button>
//           </li>
//         )}
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
