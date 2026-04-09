import React, { useState, useEffect, useCallback } from "react"
import client from "../../contentful"
import CarouselSlide from "./carouselSlide"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

const Carousel = () => {
  const [isCarouselLoading, setIsCarouselLoading] = useState(false)
  const [carouselSlides, setCarouselSlides] = useState([])

  const cleanUpCarouselSlides = useCallback(rawData => {
    const cleanSlides = rawData.map(slide => {
      const { sys, fields } = slide
      const { id } = sys
      const slideTitle = fields.title
      const slideDescription = fields.description
      const slideBg = fields.image.fields.file.url
      const updatedSlide = { id, slideTitle, slideDescription, slideBg }
      return updatedSlide
    })
    setCarouselSlides(cleanSlides)
  }, [])

  const getCarouselSlides = useCallback(async () => {
    setIsCarouselLoading(true)
    try {
      const response = await client.getEntries({
        content_type: "recipeCarousel",
      })
      if (response.items) {
        cleanUpCarouselSlides(response.items)
      } else {
        setCarouselSlides([])
      }
      setIsCarouselLoading(false)
    } catch (error) {
      console.log(error)
      setIsCarouselLoading(false)
    }
  }, [cleanUpCarouselSlides])

  useEffect(() => {
    getCarouselSlides()
  }, [getCarouselSlides])

  return (
    <Swiper modules={[Navigation, Pagination]} navigation pagination loop>
      {carouselSlides.map(slide => {
        const { id, slideBg, slideTitle, slideDescription } = slide
        return (
          <SwiperSlide key={id}>
            <CarouselSlide
              slideTitle={slideTitle}
              slideDescription={slideDescription}
              slideBg={slideBg}
            />
          </SwiperSlide>
        )
      })}
    </Swiper>
  )
}

export default Carousel
