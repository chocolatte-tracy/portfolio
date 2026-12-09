import Photo from './Photo.jsx'

// A group of photos or screenshots, listed in content.js as
//   images: [{ src: '/images/pathways-plan.png', alt: '...', caption: '...', slot: 'what goes here' }]
// Put the image files in the /public/images folder. Leave src empty for a slot.
export default function Figures({ images }) {
  return (
    <div className={`figures count-${images.length}`}>
      {images.map((img, i) => (
        <Photo key={img.src || img.slot} number={images.length > 1 ? String(i + 1).padStart(2, '0') : undefined} {...img} />
      ))}
    </div>
  )
}
