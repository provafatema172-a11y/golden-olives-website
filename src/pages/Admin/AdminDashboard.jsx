import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("orders");
  const [data, setData] = useState({ orders: [], reservations: [], messages: [], users: [] });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const navigate = useNavigate();

  // ব্যাকএন্ড পোর্টের সাথে মিলিয়ে URL সেট করা হয়েছে
  const API_URL = "http://localhost:5005"; 

  useEffect(() => {
    const isAdminLoggedIn = localStorage.getItem("adminLoggedIn");
    if (!isAdminLoggedIn) {
      navigate("/login");
    } else {
      fetchData();
    }
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [o, r, m, u] = await Promise.all([
        axios.get(`${API_URL}/api/orders`),
        axios.get(`${API_URL}/api/reservations`),
        axios.get(`${API_URL}/api/messages`),
        axios.get(`${API_URL}/api/users`)
      ]);
      setData({ orders: o.data, reservations: r.data, messages: m.data, users: u.data });
    } catch (err) { console.error("Error fetching data:", err); }
    setLoading(false);
  };

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Sales ($)',
      data: [120, 190, 300, 500, 200, 300, 450],
      borderColor: '#C5A059',
      backgroundColor: 'rgba(197, 160, 89, 0.2)',
      tension: 0.4
    }]
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_URL}/api/orders/${id}`, { status });
      fetchData();
    } catch (err) { alert("Failed to update status"); }
  };

  const deleteItem = async (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      try {
        await axios.delete(`${API_URL}/api/${activeTab}/${id}`);
        fetchData();
        alert("Deleted successfully!");
      } catch (err) { alert("Delete failed!"); }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/login");
  };

  const filteredData = data[activeTab].filter(item => {
    const name = item.customerName || item.name || "";
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div style={{textAlign:'center', marginTop:'20%', color:'#C5A059', fontSize:'24px'}}>Loading Dashboard...</div>;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: 'Montserrat' }}>
      {/* সাইডবার */}
      <div style={{ width: '250px', background: '#1a1a1a', padding: '20px', borderRight: '1px solid #333' }}>
        <h2 style={{ color: '#C5A059', textAlign: 'center', marginBottom: '30px' }}>Admin Panel</h2>
        {['orders', 'reservations', 'messages', 'users'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ width: '100%', padding: '15px', background: activeTab === tab ? '#C5A059' : 'transparent', color: '#fff', border: 'none', marginBottom: '10px', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>{tab.toUpperCase()}</button>
        ))}
        <button onClick={handleLogout} style={{ marginTop: '50px', width: '100%', background: '#d9534f', color: '#fff', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>LOGOUT</button>
      </div>

      {/* মেইন কন্টেন্ট */}
      <div style={{ flex: 1, padding: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
          {[ {title: 'Orders', val: data.orders.length}, {title: 'Users', val: data.users.length}, {title: 'Bookings', val: data.reservations.length}, {title: 'Messages', val: data.messages.length} ].map((card, i) => (
            <div key={i} style={{ background: '#1a1a1a', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
              <h4 style={{margin: '0 0 10px 0', color: '#aaa'}}>{card.title}</h4>
              <p style={{fontSize: '24px', color: '#C5A059', margin: 0}}>{card.val}</p>
            </div>
          ))}
        </div>

        <div style={{ background: '#1a1a1a', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #333', height: '250px' }}>
          <h4 style={{color: '#C5A059', marginBottom: '15px'}}>Sales Overview</h4>
          <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button onClick={fetchData} style={{ padding: '12px', background: '#333', color: '#C5A059', border: '1px solid #C5A059', borderRadius: '5px', cursor: 'pointer' }}>Refresh</button>
          <input type="text" placeholder={`Search ${activeTab}...`} onChange={(e) => setSearchTerm(e.target.value)} style={{ flex: 1, padding: '12px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '5px' }} />
        </div>

        <table style={{ width: '100%', background: '#1a1a1a', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden' }}>
          <thead>
            <tr style={{ background: '#333', color: '#C5A059' }}>
              <th style={{padding: '15px'}}>Name</th>
              <th style={{padding: '15px'}}>Details</th>
              <th style={{padding: '15px'}}>Date</th>
              <th style={{padding: '15px'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(item => (
              <tr key={item._id} style={{ borderBottom: '1px solid #222', textAlign: 'center' }}>
                <td style={{padding: '15px'}}>{item.customerName || item.name}</td>
                <td style={{padding: '15px'}}>
                  {activeTab === 'orders' ? (
                    <div>
                      <strong>Total: ${item.total}</strong><br/>
                      <select value={item.status} onChange={(e) => updateStatus(item._id, e.target.value)} style={{background: '#333', color: '#C5A059', padding: '3px'}}>
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  ) : (
                    <>{item.message || item.email || `${item.date} | ${item.time}`}</>
                  )}
                </td>
                <td style={{padding: '15px'}}>{new Date(item.createdAt).toLocaleDateString()}</td>
                <td style={{padding: '15px'}}>
                  <button onClick={() => deleteItem(item._id)} style={{background: '#d9534f', color: '#fff', border:'none', padding:'6px 12px', borderRadius:'4px', cursor:'pointer'}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;