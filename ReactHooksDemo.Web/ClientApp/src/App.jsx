import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import WeatherForecast from './Pages/WeatherForecast';
import SimplePage from './Pages/SimplePage';

const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/weather' element={<WeatherForecast />} />
                <Route path='/simple' element={<SimplePage />} />
            </Routes>
        </Layout>
    );
}

export default App;