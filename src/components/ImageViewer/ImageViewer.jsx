import './ImageViewer.css'
import closeButton from '../../assets/x-button.png'

const ImageViewer = ({ src, onClose }) => (
  <div className={src ? 'view-image' : 'view-image none'}>
    <div className="x-show-container">
      <div className="x-button-container">
        <img onClick={onClose} src={closeButton} alt="Close" />
      </div>
      <div className="show-image-container">
        <img src={src} alt="Enlarged picture" />
      </div>
    </div>
  </div>
)

export default ImageViewer
