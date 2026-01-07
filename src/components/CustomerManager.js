import React, { useState, useEffect } from 'react';
import customerService from '../services/customerService';
import styles from './CustomerManager.css'; 

const CustomerManager = () => {
    // 1. Define all necessary states
    const [customers, setCustomers] = useState([]);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [search, setSearch] = useState(''); // This fixes 'setSearch is not defined'

    useEffect(() => { 
        loadCustomers(); 
    }, []);

    const loadCustomers = async () => {
        try {
            const res = await customerService.getAll();
            setCustomers(res.data);
        } catch (error) {
            console.error("Error loading customers:", error);
        }
    };

    // This must be placed INSIDE the CustomerManager function, 
// AFTER the useState hooks and BEFORE the return statement.
const filtered = customers.filter(c => {
    const nameMatch = c.name ? c.name.toLowerCase().includes(search.toLowerCase()) : false;
    const phoneMatch = c.phone ? c.phone.includes(search) : false;
    return nameMatch || phoneMatch;
}); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await customerService.create({ name, phone });
            setName(''); 
            setPhone('');
            loadCustomers();
        } catch (error) {
            alert("Error adding customer");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.headerSection}>
                <h1 className={styles.title}>Customer Directory</h1>
                <span style={{color: '#64748b'}}>{filtered.length} entries found</span>
            </div>

            <form className={styles.inputGroup} onSubmit={handleSubmit}>
                <input 
                    className={styles.inputField}
                    placeholder="Full Name" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    required
                />
                <input 
                    className={styles.inputField}
                    placeholder="Phone Number" 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    required
                />
                <button type="submit" className={styles.addBtn}>Add Customer</button>
            </form>

            <input 
                className={styles.searchBox}
                placeholder="🔍 Search by name or phone..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)} 
            />

            <div className={styles.tableWrapper}>
                <table className={styles.customerTable}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th style={{textAlign: 'right'}}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(c => (
                            <tr key={c.phone} className={styles.customerRow}>
                                <td><strong>{c.name}</strong></td>
                                <td>{c.phone}</td>
                                <td style={{textAlign: 'right'}}>
                                    <button 
                                        className={styles.deleteBtn}
                                        onClick={async () => {
                                            if(window.confirm("Remove this customer?")) {
                                                await customerService.delete(c.phone);
                                                loadCustomers();
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CustomerManager;