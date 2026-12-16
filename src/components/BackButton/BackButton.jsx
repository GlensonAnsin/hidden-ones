import { Link } from 'react-router-dom'
import backButton from '../../assets/back-button.png'

const BackButton = ({ to }) => (
  <Link to={to}>
    <img className="back-btn" src={backButton} alt="back" />
  </Link>
)

export default BackButton
