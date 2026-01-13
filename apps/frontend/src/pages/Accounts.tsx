import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../auth/AuthProvider';

const Accounts: React.FC = () => {
  const { keycloak } = useAuth();
  const [accounts, setAccounts] = useState<any[]>([]);
  useEffect(() => {
    axios.get('/api/accounts', {
      headers: { Authorization: `Bearer ${keycloak.token}` },
    }).then(res => setAccounts(res.data));
  }, [keycloak.token]);
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-2">Accounts</h2>
      <ul>
        {accounts.map(acc => (
          <li key={acc.id} className="mb-2 p-2 border rounded">
            <div>Account #: {acc.number}</div>
            <div>Balance: {acc.balance}</div>
            <div>Type: {acc.type}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Accounts;
