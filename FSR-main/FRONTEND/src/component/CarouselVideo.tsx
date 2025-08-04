import React from 'react';

import { Carousel } from 'react-bootstrap';

import { videos } from '../data/videoData';

import '../styles/CarouselVideo.css';

const CarouselVideo: React.FC = () => {

  return (
<div className='carousel-wrapper'>
<Carousel

      controls={true}

      indicators={false}

      fade={false}

      interval={4000} // auto-slide every 4 sec

      slide={true}
>

      {videos.map((video, idx) => (
<Carousel.Item key={idx}>
<video

            className="d-block w-100 carousel-video"

            autoPlay

            muted

            loop

            playsInline

            src={video.src}

          />
</Carousel.Item>

      ))}
</Carousel>
</div>
  );

};

export default CarouselVideo;