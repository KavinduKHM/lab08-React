const Banner = ({ message }) => {
  return (
    <div className="banner" style={{ backgroundColor: '#f4f4f4', padding: '50px', textAlign: 'center' }}>
      <h2>{message}</h2>
      <button>Get Started</button>
    </div>
  );
};
export default Banner;