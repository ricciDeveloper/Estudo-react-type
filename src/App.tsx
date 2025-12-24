import './App.css';

import {Card} from './Components/Card'
import { Footer } from './Components/Footer';
import { Header } from './Components/Header';
import { Layout } from './Components/Layout';



function App() {
  return (
    <Layout>
      Hello World
      <Card 
          id={1}
          paragraph = 'Typescript'
          details = 'TS para front e backend'
        />
        <Card
          id={2}
          paragraph = 'HTML'
          details = 'HTML para frontend' 
        />
        <Card
          id={3} 
          paragraph = 'React'
          details = 'React no frontend'
        />
    </Layout>
  );
}

export default App;
