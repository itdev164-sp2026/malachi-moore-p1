import React from "react"
import * as styles from "./carousel.module.scss"

const CarouselSlide = ({ slideTitle, slideDescription, slideBg }) => {
  return (
    <div className={styles.slideWrap} style={{ backgroundImage: `url(${slideBg})` }}>
      <div className={styles.textWrap}>
        <h2>{slideTitle}</h2>
        <p>{slideDescription}</p>
      </div>
    </div>
  )
}

export default CarouselSlide
