import './AnnouncementBar.css'

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-bar__container">

        <div className="announcement-bar__offer">
          <span className="announcement-bar__badge">
            Winter Edit
          </span>

          <p className="announcement-bar__message">
            <span className="announcement-bar__desktop-message">
              Complimentary express shipping on orders over $75 · Use code
            </span>

            <span className="announcement-bar__mobile-message">
              Free express shipping $75+ ·
            </span>

            <span className="announcement-bar__coupon">
              WINTER20
            </span>
          </p>
        </div>

        <div className="announcement-bar__links">
          <a href="/orders">Track Order</a>
          <a href="/contact">Help &amp; Support</a>
        </div>

      </div>
    </div>
  )
}

export default AnnouncementBar
