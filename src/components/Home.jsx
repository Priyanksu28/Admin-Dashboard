//components/Home.jsx

import React, { useEffect, useState } from 'react'
import 
{ BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill, BsFillBellFill}
 from 'react-icons/bs'
 import 
 { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } 
 from 'recharts';


function Home() {
  // State for API data
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Transform API data for charts
  const staticData = [
    { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
    { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
    { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
    { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
    { name: 'Page F', uv: 2390, pv: 3800, amt: 2500 },
    { name: 'Page G', uv: 3490, pv: 4300, amt: 2100 },
  ];

  // If users are loaded, use them for the chart
  const chartData = users.length > 0
    ? users.map((user) => ({
        name: user.name,
        uv: user.email.length, // Example: email length
        pv: user.company?.name.length || 0, // Example: company name length
        amt: user.username.length, // Example: username length
      }))
    : staticData;

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        // Simulate some users with empty email fields
        const modified = data.map((user, idx) =>
          (idx === 1 || idx === 4) ? { ...user, email: '' } : user
        );
        setUsers(modified);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);
// ...existing code...

  return (
    <main className='main-container'>
      <div className='main-title'>
        <h3>DASHBOARD</h3>
      </div>

      <div className='main-cards'>
        <div className='card'>
          <div className='card-inner'>
            <h3>NAME</h3>
            <BsFillArchiveFill className='card_icon'/>
          </div>
          <h1>{users.length}</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>EMAIL</h3>
            <BsFillGrid3X3GapFill className='card_icon'/>
          </div>
          <h1>{users.filter(u => u.email && u.email.trim() !== '').length}</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>COMPANY</h3>
            <BsPeopleFill className='card_icon'/>
          </div>
          <h1>{users.filter(u => u.company && u.company.name).length}</h1>
        </div>
        <div className='card'>
          <div className='card-inner'>
            <h3>USERNAME</h3>
            <BsFillBellFill className='card_icon'/>
          </div>
          <h1>{users.length}</h1>
        </div>
      </div>

      <div className='charts'>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            width={500}
            height={300}
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="pv" fill="#8884d8" />
            <Bar dataKey="uv" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            width={500}
            height={300}
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* API Data Table */}
      <div style={{ marginTop: 40 }}>
        <h2>User List (Sample API Data)</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!loading && !error && (
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{ minWidth: 600, width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
              <thead>
                <tr>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Name</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Email</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Company</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.id}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.name}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px', wordBreak: 'break-all' }}>{user.email}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.company.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default Home