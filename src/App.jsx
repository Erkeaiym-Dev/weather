import React from 'react';
import Card from "./components/Card.jsx";
import './App.css'
import {ToastContainer} from "react-toastify";
const App = () => {
    return (
        <div className="body">
            <Card/>
            <ToastContainer
                position="top-right"
                autoClose={1000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </div>
    );

};

export default App;