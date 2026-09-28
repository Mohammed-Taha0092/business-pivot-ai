import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import DataAnalysis from './pages/DataAnalysis'
import Prediction from './pages/Prediction'
import Classification from './pages/Classification'
import Segmentation from './pages/Segmentation'
import Optimization from './pages/Optimization'
import Reasoning from './pages/Reasoning'
import Assistant from './pages/Assistant'
import NotFound from './pages/NotFound'

export default function App(){
 return <Routes><Route element={<Layout/>}><Route path="/" element={<Dashboard/>}/><Route path="/data" element={<DataAnalysis/>}/><Route path="/prediction" element={<Prediction/>}/><Route path="/classification" element={<Classification/>}/><Route path="/segmentation" element={<Segmentation/>}/><Route path="/optimization" element={<Optimization/>}/><Route path="/reasoning" element={<Reasoning/>}/><Route path="/assistant" element={<Assistant/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>
}
