import NavBar from './components/NavBar';
import Greeting from './components/Greeting';
import Banner from './components/Banner';
import Card from './components/Card';
import Button from './components/Button';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Greeting />
      <Banner message="Welcome to our New Collection!" />
      
      <section style={{ display: 'flex', gap: '20px', padding: '20px' }}>
        <Card 
          title="React Framework" 
          description="Learn the basics of building UI." 
          imageUrl="https://via.placeholder.com/150" 
        />
      </section>

      <div style={{ padding: '20px' }}>
        <Button label="Submit" color="green" size="large" />
        <Button label="Cancel" color="red" size="small" />
      </div>

      <Testimonial 
        quote="This lab was very helpful!" 
        name="Ravindu Sooriyaarachchi" 
        photo="https://via.placeholder.com/50" 
      />
      
      <Footer />
    </div>
  );
}

export default App;