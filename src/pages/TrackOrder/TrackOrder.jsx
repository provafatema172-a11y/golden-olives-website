import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function TrackOrder() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // UI-এর স্টেপস
    const steps = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'];

    // ডাটাবেসের স্ট্যাটাসকে UI স্টেপসের সাথে মেলানোর জন্য ম্যাপ
    const getStatusIndex = (status) => {
        const mapping = {
            'Pending': 0,        // Order Placed
            'Preparing': 1,      // Preparing
            'Out for Delivery': 2, // Out for Delivery
            'Delivered': 3       // Delivered
        };
        return mapping[status] !== undefined ? mapping[status] : 0;
    };

    useEffect(() => {
        axios.get(`http://localhost:5005/api/order/${id}`)
            .then(res => {
                setOrder(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching order:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div style={{color:'#fff', textAlign:'center', marginTop:'50px'}}>Loading...</div>;
    if (!order) return <div style={{color:'#fff', textAlign:'center', marginTop:'50px'}}>Order not found!</div>;

    const currentStatusIndex = getStatusIndex(order.status);

    return (
        <div style={{ padding: '40px', background: '#0a0a0a', minHeight: '100vh', color: '#fff', fontFamily: 'Montserrat' }}>
            <h2 style={{ marginBottom: '30px', color: '#C5A059', textAlign: 'center' }}>Track Your Order: #{id.slice(-6)}</h2>
            
            <div style={{ background: '#1a1a1a', padding: '40px', borderRadius: '10px', maxWidth: '600px', margin: '0 auto', border: '1px solid #333' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    {steps.map((step, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            {/* সার্কেল */}
                            <div style={{ 
                                width: '40px', height: '40px', borderRadius: '50%', 
                                background: currentStatusIndex >= index ? '#C5A059' : '#333',
                                color: '#0a0a0a', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                fontWeight: 'bold', border: '2px solid #C5A059'
                            }}>
                                {currentStatusIndex >= index ? '✓' : index + 1}
                            </div>
                            
                            {/* টেক্সট */}
                            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '18px', color: currentStatusIndex >= index ? '#fff' : '#888' }}>
                                {step}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button onClick={() => navigate('/dashboard')} style={{ background: '#C5A059', color: '#0a0a0a', padding: '10px 25px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default TrackOrder;