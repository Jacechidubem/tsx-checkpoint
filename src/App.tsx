import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/counter';
import './App.css';

// Demonstrating both components
const App: React.FC = () => {
  return (
    <div>
      <h1>Building React Apps with TypeScript</h1>
      <Greeting name="Joseph" />
      <Counter />
    </div>
  );
};

export default App;
