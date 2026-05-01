const Card = ({ title, description, imageUrl }) => {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} style={{ width: '200px' }} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};
export default Card;