import {useState} from 'react'
import './App.css'
import {useEffect} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function App() {
    // useState钩子函数:初始渲染时设定count为0 并负责后续的更新
    const [page, setPage] = useState(0)
    const [size] = useState(3)
    const navigate = useNavigate();


}

export default App