const Button = ({ label, color, size }) => {
  const style = {
    backgroundColor: color || 'blue',
    padding: size === 'large' ? '15px 30px' : '10px 20px',
    color: 'white',
    border: 'none',
    borderRadius: '5px'
  };
  return <button style={style}>{label}</button>;
};
export default Button;