import { useState } from 'react';
import axios from 'axios';
import Button from './Button';

function Office() {
  const [offName, setOffName] = useState('');
  const [offNumber, setOffNumber] = useState(0);
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState('');

  async function saveOffice() {
    const response = await axios.post('http://localhost:8082/api/office/save', {
      name: offName,
      officeNumber: offNumber,
    });

    if (response.status === 200) {
      alert('the office is saved successfuly');
      getOffices();
    } else {
      alert('Something happened');
    }
  }

  async function getOffices() {
    const response = await axios.get('http://localhost:8082/api/office/all');

    if (response.status === 200) {
      setOffices(response.data);
    }
  }

  async function searchOffices() {
    const response = await axios.get(
      `http://localhost:8082/api/office/search/${encodeURIComponent(search)}`
    );

    if (response.status === 200) {
      setOffices(response.data);
    } else {
      alert('Something happened');
    }
  }

  async function deleteOffice(id) {
    const response = await axios.delete(
      'http://localhost:8082/api/office/delete/' + id
    );

    if (response.status === 200) {
      alert('the office is deleted successfuly');
      getOffices();
    } else {
      alert('Something happened');
    }
  }

  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <h1>Offices</h1>

      <div>
        <div>
          <label>Office Number: </label>
          <input
            type="number"
            onChange={(event) => setOffNumber(event.target.value)}
          />
        </div>
        <div>
          <label>Office Name: </label>
          <input
            type="text"
            onChange={(event) => setOffName(event.target.value)}
          />
        </div>
        <Button buttonlabel="Save" action={saveOffice} />
      </div>

      <Button buttonlabel="Show All Offices" action={getOffices} />

      <div>
        <label>Search by office name or number: </label>
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Button buttonlabel="Search" action={searchOffices} />
      </div>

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
            <th style={{ padding: '8px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {offices.map((office) => (
            <tr key={office.officeNumber}>
              <td style={{ padding: '8px' }}>{office.officeNumber}</td>
              <td style={{ padding: '8px' }}>{office.name}</td>
              <td style={{ padding: '8px' }}>
                <button
                  onClick={() => deleteOffice(office.officeNumber)}
                  style={{
                    backgroundColor: 'red',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '5px 12px',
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
  );
}

export default Office;