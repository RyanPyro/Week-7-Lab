import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router'
import Layout from "./routes/Layout.jsx"
import DetailView from './routes/DetailView.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<App />} />
      <Route path="/coinDetails/:symbol"element={<DetailView />}/>
    </Route>
  </Routes>
</BrowserRouter>
)
