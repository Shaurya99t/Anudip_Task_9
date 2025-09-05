import React, { useState } from 'react';

function App() {
  // State for Counter App
  const [count, setCount] = useState(0);

  // State for Toggle Button
  const [isOn, setIsOn] = useState(false);

  // State for List Rendering (Fruits)
  const [fruits, setFruits] = useState([
    "Apple", "Banana", "Orange", "Grapes", "Strawberry", 
    "Pineapple", "Mango", "Kiwi", "Blueberry", "Raspberry"
  ]);
  const [newFruit, setNewFruit] = useState("");

  // Counter App Handlers
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  // Toggle Button Handler
  const handleToggle = () => {
    setIsOn(prevIsOn => !prevIsOn);
  };

  // List Rendering Handlers (Fruits)
  const removeFruit = (indexToRemove) => {
    setFruits(prevFruits => prevFruits.filter((_, index) => index !== indexToRemove));
  };

  const handleAddFruit = () => {
    if (newFruit.trim() !== "" && !fruits.includes(newFruit.trim())) {
      setFruits(prevFruits => [...prevFruits, newFruit.trim()]);
      setNewFruit(""); // Clear input after adding
    }
  };

  const handleFruitInputChange = (event) => {
    setNewFruit(event.target.value);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>React app for Task </h1>
      <p style={styles.tagline}>Made with use of `useState` and list rendering.</p>

      {/* Counter App */}
      <div style={styles.section}>
        <h2 style={styles.sectionHeader}>1. Counter App</h2>
        <p style={styles.counterText}>Current Count: <span style={styles.countValue}>{count}</span></p>
        <div style={styles.buttonGroup}>
          <button onClick={handleIncrement} style={styles.button}>Increase (+)</button>
          <button onClick={handleDecrement} style={styles.button}>Decrease (-)</button>
        </div>
      </div>

      {/* Toggle Button */}
      <div style={styles.section}>
        <h2 style={styles.sectionHeader}>2. Toggle Switch</h2>
        <button 
          onClick={handleToggle} 
          style={{ ...styles.toggleButton, backgroundColor: isOn ? '#4CAF50' : '#f44336' }}
        >
          {isOn ? 'ON' : 'OFF'}
        </button>
        <p style={styles.toggleStatus}>Status: {isOn ? 'Active' : 'Inactive'}</p>
      </div>

      {/* List Rendering */}
      <div style={styles.section}>
        <h2 style={styles.sectionHeader}>3. Delicious Fruit List</h2>
        
        {/* Add Fruit Input */}
        <div style={styles.addFruitContainer}>
          <input
            type="text"
            value={newFruit}
            onChange={handleFruitInputChange}
            placeholder="Add a new fruit..."
            style={styles.fruitInput}
          />
          <button onClick={handleAddFruit} style={styles.addButton}>Add Fruit</button>
        </div>

        <ul style={styles.fruitList}>
          {fruits.map((fruit, index) => (
            <li key={index} style={styles.fruitItem}>
              {fruit}
              <button 
                onClick={() => removeFruit(index)} 
                style={styles.removeButton}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Inline Styles
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    padding: '30px',
    maxWidth: '800px',
    margin: '40px auto',
    backgroundColor: '#f9f9f9',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    textAlign: 'center',
    color: '#333',
  },
  header: {
    color: '#2c3e50',
    fontSize: '2.5em',
    marginBottom: '10px',
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
  },
  tagline: {
    color: '#7f8c8d',
    fontSize: '1.1em',
    marginBottom: '30px',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '25px',
    marginBottom: '30px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    borderLeft: '5px solid #3498db',
  },
  sectionHeader: {
    color: '#34495e',
    fontSize: '1.8em',
    marginBottom: '20px',
  },
  counterText: {
    fontSize: '1.2em',
    marginBottom: '15px',
  },
  countValue: {
    fontSize: '1.5em',
    fontWeight: 'bold',
    color: '#27ae60',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  button: {
    padding: '12px 25px',
    fontSize: '1em',
    cursor: 'pointer',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#3498db',
    color: 'white',
    transition: 'background-color 0.3s ease',
  },
  buttonHover: { // For actual hover, you'd use CSS-in-JS or a stylesheet
    backgroundColor: '#2980b9',
  },
  toggleButton: {
    padding: '12px 30px',
    fontSize: '1.1em',
    cursor: 'pointer',
    borderRadius: '25px',
    border: 'none',
    color: 'white',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
    outline: 'none',
  },
  toggleStatus: {
    marginTop: '15px',
    fontSize: '1.1em',
    color: '#555',
  },
  addFruitContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  fruitInput: {
    padding: '10px 15px',
    fontSize: '1em',
    borderRadius: '8px',
    border: '1px solid #ddd',
    width: '60%',
    maxWidth: '300px',
  },
  addButton: {
    padding: '10px 20px',
    fontSize: '1em',
    cursor: 'pointer',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#2ecc71',
    color: 'white',
    transition: 'background-color 0.3s ease',
  },
  fruitList: {
    listStyleType: 'none',
    padding: '0',
  },
  fruitItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    margin: '8px 0',
    padding: '10px 15px',
    borderRadius: '8px',
    fontSize: '1.1em',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
  },
  removeButton: {
    background: 'none',
    border: 'none',
    color: '#e74c3c',
    cursor: 'pointer',
    fontSize: '0.9em',
    marginLeft: '15px',
    padding: '5px 10px',
    borderRadius: '5px',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  },
  removeButtonHover: { // For actual hover
    backgroundColor: '#e74c3c',
    color: 'white',
  },
  footer: {
    marginTop: '40px',
    fontSize: '0.9em',
    color: '#95a5a6',
  }
};

export default App;