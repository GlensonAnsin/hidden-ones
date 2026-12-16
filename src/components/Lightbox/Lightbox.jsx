import { useEffect, useRef } from 'react'
import styles from './Lightbox.module.css'

const SWIPE_DISTANCE = 50

const Lightbox = ({ images, index, onClose, onIndexChange }) => {
  const dialogRef = useRef(null)
  const touchStartX = useRef(null)
  const isOpen = index !== null
  const count = images.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const move = (step) => onIndexChange((index + step + count) % count)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') move(-1)
    else if (event.key === 'ArrowRight') move(1)
  }

  const handleClick = (event) => {
    if (event.target === event.currentTarget || event.target.dataset.dismiss !== undefined) {
      dialogRef.current.close()
    }
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) move(distance > 0 ? -1 : 1)
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Image viewer"
      onClose={() => isOpen && onClose()}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      {isOpen && (
        <div className={styles.stage} data-dismiss>
          <button type="button" className={styles.close} onClick={() => dialogRef.current.close()}>
            <span aria-hidden="true">&times;</span>
            <span className="visually-hidden">Close image viewer</span>
          </button>
          <figure
            className={styles.figure}
            onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX }}
            onTouchEnd={handleTouchEnd}
          >
            <img className={styles.image} src={images[index].src} alt={images[index].alt} decoding="async" />
            <figcaption className={styles.caption} aria-live="polite">
              {index + 1} of {count}
            </figcaption>
          </figure>
          {count > 1 && (
            <>
              <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => move(-1)}>
                <span aria-hidden="true">&#8249;</span>
                <span className="visually-hidden">Previous image</span>
              </button>
              <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => move(1)}>
                <span aria-hidden="true">&#8250;</span>
                <span className="visually-hidden">Next image</span>
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}

export default Lightbox
