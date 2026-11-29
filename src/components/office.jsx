import { useState } from 'react';
import axios from 'axios';
import Button from './Button';

function Office() {
  const [offices, setOffices] = useState([]);

  async function getOffices() {
    const response = await axios.get('http://localhost:8082/api/office/all');

    if (response.status === 200) {
      setOffices(response.data);
    }
  }

  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <h1>Offices</h1>

      <Button buttonlabel="Show All Offices" action={getOffices} />

      <h2>Available Offices</h2>
      <table
        border="1"
        style={{
          borderCollapse: 'collapse',
          margin: '15px auto',
          textAlign: 'center',
          width: '70%',
        }}
      >
        <thead style={{ backgroundColor: '#1e3a8a', color: 'white' }}>
          <tr>
            <th style={{ padding: '8px' }}>Office Number</th>
            <th style={{ padding: '8px' }}>Office Name</th>
          </tr>
        </thead>
        <tbody>
          {offices.map((office) => (
            <tr key={office.officeNumber}>
              <td style={{ padding: '8px' }}>{office.officeNumber}</td>
              <td style={{ padding: '8px' }}>{office.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Office;