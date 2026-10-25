import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './app.css';

import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { Login } from './login/login';
import { Play } from './play/play';
import { Scores } from './scores/scores';
import { About } from './about/about';
import { AuthState } from './login/authState';


function App() {
    const [userName, setUserName] = React.useState(localStorage.getItem('username') || '');
    const currentAuthState = userName ? AuthState.Authenticated : AuthState.Unauthenticated;
    const [authState, setAuthState] = React.useState(currentAuthState);

  return (
    <BrowserRouter>
        <div className="body bg-primary text-light lato-regular">
            <header className="container-fluid">
                    <nav className="navbar fixed-top navbar-dark">
                        <div className="navbar-brand">Memory Madness</div>
                        <menu className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link active" to="">Home</NavLink>
                            </li>
                            {authState === AuthState.Authenticated && (
                            <li className="nav-item">
                                <NavLink className="nav-link" to="play">Play</NavLink>
                            </li>
                            )}
                            
                            {authState === AuthState.Authenticated && (
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="scores">
                                        Leaderboard
                                    </NavLink>
                                </li>
                            )}
                            <li className="nav-item">
                                <NavLink className="nav-link" to="about">About</NavLink>
                            </li>
                        </menu>
                    </nav>
            </header>

    <Routes>
        <Route path='/' element={
            <Login
                userName = {userName}
                authState = {authState}
                onAuthChange = {(userName, authState) => {
                    setAuthState(authState);
                    setUserName(userName);
                        }
                    }
            />} exact />
        <Route path='/play' element={<Play username={userName} />} />
        <Route path='/scores' element={<Scores />} />
        <Route path='/about' element={<About />} />
        <Route path='*' element={<NotFound />} />
    </Routes>

    <footer className="bg-primary text-white-50">
            <div className="container-fluid">
                <span className="text-reset">Jackson P</span>
                <a className="text-reset" href="https://github.com/Japow05/startup">GitHub</a>
            </div>
        </footer>
  </div>
  </BrowserRouter>

  );
}

function NotFound() {
  return <main className="container-fluid bg-secondary text-center">404: Return to sender. Address unknown.</main>;
}

export default App;

