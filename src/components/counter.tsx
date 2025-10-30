// Step 1: Import Component from react
import  { Component } from 'react';

// Step 2: Define state interface (to type component state)
interface CounterState {
  count: number;
}

// Step 3: Create the class component with typed state
class Counter extends Component<{}, CounterState> {
  // Step 4: Initialize state with type safety
  state: CounterState = {
    count: 0
  };

  // Step 5: Define a method to update the state
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Render UI using JSX
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 7: Export component
export default Counter;
