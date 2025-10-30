// Step 1: Import React
import React from 'react';

// Step 2: Define props interface (to type the component's props)
interface GreetingProps {
  name: string;
}

// Step 3: Create the component using TypeScript (React.FC)
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 4: Return JSX with the typed prop
  return <div>Hello, {name}!</div>;
};

// Step 5: Export the component
export default Greeting;
