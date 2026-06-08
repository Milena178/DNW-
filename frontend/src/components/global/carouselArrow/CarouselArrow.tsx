import './CarouselArrow.css';

interface CarouselArrowProps {
  direction: 'left' | 'right';
}

export function CarouselArrow({ direction }: CarouselArrowProps) {
  return (
    <div className={`carousel-arrow carousel-arrow--${direction}`}>
      <div className='carousel-arrow__chevron' />
      <div className='carousel-arrow__diamond' />
      <div className='carousel-arrow__line' />
    </div>
  );
}
