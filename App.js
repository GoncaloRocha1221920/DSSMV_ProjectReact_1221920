import React, {Component} from 'react';
import {View, Text} from 'react-native';

/*class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      title: 'BuildPlanner',
    };
  }

  render() {
    const title = this.state.title;
    return (
      <View style={{paddingVertical: 50, paddingHorizontal: 16}}>
        <Text>{title}</Text>
      </View>
    );
  }
}*/

const App = (props) => {
  return (
    <View style={{paddingVertical: 50, paddingHorizontal: 16}}>
      <Text>BuildPlanner</Text>
    </View>
  )
}
export default App