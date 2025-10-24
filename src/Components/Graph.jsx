import React, { useState, useEffect, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  AreaChart, Area,
  PieChart, Pie, Cell,
  ScatterChart, Scatter,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, Brush
} from "recharts";

// Random colors for graphs
const COLORS = ["#8884d8","#82ca9d","#ffc658","#ff7f50","#a4de6c","#d0ed57","#8dd1e1"];

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const makeData = (n=8) => {
  return Array.from({length:n}).map((_,i)=>({
    month: months[i],
    value1: Math.floor(Math.random()*800)+100,
    value2: Math.floor(Math.random()*700)+100,
    value3: Math.floor(Math.random()*500)+50
  }));
};

export default function Graph(){
  const [chartType, setChartType] = useState("bar");
  const [data, setData] = useState(makeData(8));
  const [live, setLive] = useState(false);

  // Auto update (live mode)
  useEffect(()=>{
    if(!live) return;
    const timer = setInterval(()=>{
      setData(prev => {
        const next = {
          month: months[(prev.length) % 12],
          value1: Math.floor(Math.random()*800)+100,
          value2: Math.floor(Math.random()*700)+100,
          value3: Math.floor(Math.random()*500)+50
        };
        return [...prev.slice(-7), next]; // keep 8 recent
      });
    }, 3000);
    return ()=>clearInterval(timer);
  },[live]);

  const memoData = useMemo(()=>data,[data]);

  return (
    <div style={{width:"100%", maxWidth:900, margin:"40px auto", padding:"10px"}}>
      <h2 style={{textAlign:"center", marginBottom:"20px"}}>📊 React Graph Practice</h2>
      
      <div style={{display:"flex", justifyContent:"center", gap:"10px", marginBottom:"10px"}}>
        <select value={chartType} onChange={e=>setChartType(e.target.value)}>
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
          <option value="area">Area Chart</option>
          <option value="pie">Pie Chart</option>
          <option value="scatter">Scatter Chart</option>
          <option value="radar">Radar Chart</option>
          <option value="combo">Combo (Bar + Line)</option>
        </select>
        <button onClick={()=>setData(makeData(8))}>🔁 Randomize</button>
        <button onClick={()=>setLive(l=>!l)}>{live? "⏹ Stop Live":"▶ Start Live"}</button>
      </div>

      <div style={{width:"100%", height:400, border:"1px solid #ddd", borderRadius:"10px"}}>
        <ResponsiveContainer>
          {chartType === "bar" && (
            <BarChart data={memoData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value1" fill={COLORS[0]} />
              <Bar dataKey="value2" fill={COLORS[1]} />
              <Brush dataKey="month"/>
            </BarChart>
          )}

          {chartType === "line" && (
            <LineChart data={memoData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value1" stroke={COLORS[0]} />
              <Line type="monotone" dataKey="value2" stroke={COLORS[1]} />
              <Brush />
            </LineChart>
          )}

          {chartType === "area" && (
            <AreaChart data={memoData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="value1" fill={COLORS[0]} stroke={COLORS[0]} />
              <Area type="monotone" dataKey="value2" fill={COLORS[1]} stroke={COLORS[1]} />
            </AreaChart>
          )}

          {chartType === "pie" && (
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie data={memoData} dataKey="value1" nameKey="month" cx="50%" cy="50%" outerRadius={120} label>
                {memoData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}

          {chartType === "scatter" && (
            <ScatterChart>
              <CartesianGrid />
              <XAxis dataKey="value1" name="Value1" />
              <YAxis dataKey="value2" name="Value2" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Points" data={memoData.map(d=>({value1:d.value1, value2:d.value2}))} fill={COLORS[2]} />
            </ScatterChart>
          )}

          {chartType === "radar" && (
            <RadarChart outerRadius="80%" data={memoData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="month" />
              <PolarRadiusAxis />
              <Radar name="Value1" dataKey="value1" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.6} />
              <Radar name="Value2" dataKey="value2" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.4} />
              <Legend />
            </RadarChart>
          )}

          {chartType === "combo" && (
            <BarChart data={memoData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value1" fill={COLORS[0]} />
              <Line type="monotone" dataKey="value2" stroke={COLORS[1]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
