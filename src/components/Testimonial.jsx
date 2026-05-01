const Testimonial = ({ quote, name, photo }) => {
  return (
    <div className="testimonial">
      <img src={photo} alt={name} style={{ borderRadius: '50%', width: '50px' }} />
      <p>"{quote}"</p>
      <h4>- {name}</h4>
    </div>
  );
};
export default Testimonial;