import React, { useState } from 'react';
import { X, MapPin, Clock, Heart, Sparkles, ChefHat } from 'lucide-react';

// Import store location images
import StoreImg1 from '../Bilder/unnamed.webp';
import StoreImg2 from '../Bilder/unnamed (1).webp';
import StoreImg3 from '../Bilder/unnamed (2).webp';

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const AboutUs: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: StoreImg2,
      title: 'Unser Ambiente',
      description: 'Entspannte Atmosphäre mit Sitzplätzen im Freien – perfekt für einen gemütlichen Besuch mit Familie und Freunden.',
      icon: <Heart className="w-4 h-4" />
    },
    {
      id: 2,
      src: StoreImg1,
      title: 'Unser Laden',
      description: 'Willkommen in der Manti Manufaktur! Besuchen Sie uns in der Zielstraße 14 in Mannheim und genießen Sie handgemachte Manti in gemütlicher Atmosphäre.',
      icon: <MapPin className="w-4 h-4" />
    },
    {
      id: 3,
      src: StoreImg3,
      title: 'Unsere Location',
      description: 'Finden Sie uns im Herzen von Mannheim. Wir freuen uns auf Ihren Besuch!',
      icon: <Sparkles className="w-4 h-4" />
    }
  ];

  return (
    <>
      <section id="about" className="py-12 md:py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Seit 2020 in Mannheim</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-light text-stone-800 leading-tight">
                Über die{' '}
                <span className="text-orange-500 font-normal italic">Manti</span>
                <br />
                <span className="text-orange-500 font-normal italic">Manufaktur</span>
              </h2>
              
              <p className="text-lg text-stone-600 leading-relaxed">
                In unserer Manufaktur verbinden wir jahrhundertealte türkische Tradition 
                mit moderner Handwerkskunst. Jeder einzelne Manti wird mit Hingabe 
                von Hand gefertigt – genau so, wie es unsere Großmütter uns gelehrt haben.
              </p>
              
              <p className="text-base text-stone-500 leading-relaxed">
                Was als kleines Familienprojekt begann, ist heute ein Ort der Begegnung 
                geworden. Bei uns schmecken Sie nicht nur exzellente Manti, sondern 
                erleben auch die Wärme und Gastfreundschaft der türkischen Kultur. 
                Unsere Zutaten sind stets frisch, regional und mit Sorgfalt ausgewählt.
              </p>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800">100% Handgemacht</p>
                    <p className="text-sm text-stone-500">Mit Liebe gefertigt</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-stone-800 flex items-center justify-center text-white">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800">Frisch zubereitet</p>
                    <p className="text-sm text-stone-500">Täglich neu</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Gallery */}
            <div className="grid grid-cols-2 gap-4">
              {/* Large Feature Image */}
              <div 
                className="col-span-2 relative group cursor-pointer overflow-hidden rounded-3xl shadow-xl"
                onClick={() => setSelectedImage(galleryImages[0])}
              >
                <img 
                  src={galleryImages[0].src} 
                  alt={galleryImages[0].title}
                  className="w-full h-48 md:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-orange-400 mb-2">
                    {galleryImages[0].icon}
                    <span className="text-sm font-medium">Entdecken</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{galleryImages[0].title}</h3>
                </div>
                
              </div>

              {/* Two Smaller Images */}
              {galleryImages.slice(1).map((image) => (
                <div 
                  key={image.id}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                  onClick={() => setSelectedImage(image)}
                >
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-36 md:h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-2 text-orange-400 mb-1">
                      {image.icon}
                      <span className="text-xs font-medium">Ansehen</span>
                    </div>
                    <h3 className="text-base font-semibold text-white">{image.title}</h3>
                  </div>
                  
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/95 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-stone-800 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-900/80 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title}
              className="w-full h-[35vh] md:h-[50vh] object-cover"
            />
            
            <div className="p-4 md:p-8">
              <div className="flex items-center gap-2 text-orange-400 mb-3">
                {selectedImage.icon}
                <span className="text-sm font-medium">Manti Manufaktur</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">{selectedImage.title}</h3>
              <p className="text-stone-400 leading-relaxed">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutUs;
