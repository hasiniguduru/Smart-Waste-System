import React, { createContext, useContext, useState, useEffect } from 'react';

const WasteContext = createContext();

export const useWaste = () => useContext(WasteContext);

const INITIAL_BINS = [
  { id: 'B001', location: 'Main Canteen', type: 'Bio-degradable', capacity: 50, current: 0 },
  { id: 'B002', location: 'Hostel Block A', type: 'Plastic', capacity: 40, current: 0 },
  { id: 'B003', location: 'Central Library', type: 'Paper', capacity: 30, current: 0 },
  { id: 'B004', location: 'Engineering Workshop', type: 'Metal', capacity: 60, current: 0 },
  { id: 'B005', location: 'Admin Building', type: 'Paper', capacity: 25, current: 0 },
];

export const WasteProvider = ({ children }) => {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('swsms_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [bins, setBins] = useState(() => {
    const saved = localStorage.getItem('swsms_bins');
    return saved ? JSON.parse(saved) : INITIAL_BINS;
  });

  const [alerts, setAlerts] = useState(() => {
    const saved = localStorage.getItem('swsms_alerts');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('swsms_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('swsms_records', JSON.stringify(records));
    localStorage.setItem('swsms_bins', JSON.stringify(bins));
    localStorage.setItem('swsms_alerts', JSON.stringify(alerts));
    if (user) {
      localStorage.setItem('swsms_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('swsms_user');
    }
  }, [records, bins, alerts, user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const addRecord = (record) => {
    const newRecord = { ...record, id: Date.now() };
    setRecords(prev => [newRecord, ...prev]);

    // Update Bin Status
    setBins(prevBins => {
      const updatedBins = prevBins.map(bin => {
        if (bin.id === record.binId) {
          const newWeight = bin.current + parseFloat(record.weight);
          
          // Check for alerts
          if (newWeight >= bin.capacity) {
            const newAlert = {
              id: Date.now() + 1,
              type: 'danger',
              message: `Critical: Bin ${bin.id} at ${bin.location} has reached full capacity!`,
              timestamp: new Date().toLocaleString()
            };
            setAlerts(prev => [newAlert, ...prev]);
          } else if (newWeight >= bin.capacity * 0.8) {
            const newAlert = {
              id: Date.now() + 1,
              type: 'warning',
              message: `Warning: Bin ${bin.id} at ${bin.location} is 80% full.`,
              timestamp: new Date().toLocaleString()
            };
            setAlerts(prev => [newAlert, ...prev]);
          }

          return { ...bin, current: newWeight };
        }
        return bin;
      });
      return updatedBins;
    });
  };

  const clearAlerts = () => setAlerts([]);

  const value = {
    records,
    bins,
    alerts,
    user,
    login,
    logout,
    addRecord,
    clearAlerts
  };

  return (
    <WasteContext.Provider value={value}>
      {children}
    </WasteContext.Provider>
  );
};
