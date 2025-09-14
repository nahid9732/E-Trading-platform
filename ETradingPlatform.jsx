
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ETradingPlatform() {
    const [price, setPrice] = useState(100);
    const [history, setHistory] = useState([{time:0, price:100}]);

    useEffect(() => {
        const interval = setInterval(() => {
            const change = (Math.random() - 0.5) * 2;
            const newPrice = Math.max(0, price + change);
            setPrice(newPrice);
            setHistory(prev => [...prev, {time: prev.length, price: newPrice}]);
        }, 1000);
        return () => clearInterval(interval);
    }, [price]);

    return (
        <div style={{padding:"20px"}}>
            <h1>OTC Market Simulator</h1>
            <p>Current Price: {price.toFixed(2)}</p>
            <LineChart width={400} height={200} data={history}>
                <XAxis dataKey="time"/>
                <YAxis/>
                <Tooltip/>
                <CartesianGrid stroke="#eee" strokeDasharray="5 5"/>
                <Line type="monotone" dataKey="price" stroke="#8884d8"/>
            </LineChart>
            <button onClick={() => alert('CALL clicked')}>CALL</button>
            <button onClick={() => alert('PUT clicked')}>PUT</button>
        </div>
    );
}
