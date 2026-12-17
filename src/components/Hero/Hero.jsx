import PropTypes from "prop-types"
import "./hero.css"

function Hero({ title, img, id }) {
  return (
    <div className="hero" id={id}>
      <h2 className="hero__title">{title}</h2>
      {img && <img className="hero__img" src={`/${img}.png`} />}
    </div>
  )
}

Hero.propTypes = {
  title: PropTypes.string.isRequired,
  img: PropTypes.string,
  id: PropTypes.string,
}

export default Hero
