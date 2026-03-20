import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateItem from './pages/CreateItem';
import ItemDetail from './pages/ItemDetail';
import EditItem from './pages/EditItem';
import Profile from './pages/Profile';
import './styles/App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/create" element={<CreateItem />} />
                        <Route path="/item/:id" element={<ItemDetail />} />
                        <Route path="/edit/:id" element={<EditItem />} />
                        <Route path="/profile" element={<Profile />} />
                    </Routes>
                </main>
                <footer className="footer">
                    <p>© 2026 Мой Блог | Проектная работа СИП</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
