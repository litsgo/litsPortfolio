import { useState } from 'react';
import { Play, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Reveal from '@/components/Reveal';
import { useInView } from '@/hooks/use-in-view';

// Web-sized copies of the videos live in public/videos (originals are in the git-ignored videos/ folder)
const videoPath = (file: string) => `${import.meta.env.BASE_URL}videos/${file}`;

const videos = [
  {
    title: 'BUGEMCO Learning Center Promotional Video',
    duration: '2:49',
    src: videoPath('blc-promo-1.mp4'),
    poster: videoPath('blc-promo-1.jpg'),
  },
  {
    title: 'BUGEMCO Learning Center Promotional Video 2',
    duration: '1:49',
    src: videoPath('blc-promo-2.mp4'),
    poster: videoPath('blc-promo-2.jpg'),
  },
  {
    title: 'BUGEMCO Lupang Hinirang',
    duration: '1:40',
    src: videoPath('bugemco-lupang-hinirang.mp4'),
    poster: videoPath('bugemco-lupang-hinirang.jpg'),
  },
  {
    title: 'Member Testimonial',
    duration: '8:05',
    src: videoPath('member-testimonial.mp4'),
    poster: videoPath('member-testimonial.jpg'),
  },
];

type Video = (typeof videos)[number];

const Videos = () => {
  const { ref: sectionRef, inView: isVisible } = useInView<HTMLElement>();
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <section id="videos" ref={sectionRef}>
      <div className="section-container">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Video <span className="gradient-text">Productions</span>
            </h2>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Videos I have shot, edited, and produced, from promotional materials to member testimonials.
            </p>
          </div>

          {/* Videos grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <Reveal key={index} delay={(index % 2) * 120} className="h-full">
                <Card
                  className="group h-full overflow-hidden card-hover cursor-pointer"
                  onClick={() => setActiveVideo(video)}
                >
                  {/* Thumbnail with play button */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.poster}
                      alt={`${video.title} thumbnail`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        type="button"
                        aria-label={`Play ${video.title}`}
                        className="relative bg-gradient-primary p-4 rounded-full shadow-glow transition-transform duration-300 group-hover:scale-110"
                      >
                        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
                        <Play className="relative h-6 w-6 text-white fill-white translate-x-0.5" />
                      </button>
                    </div>

                    <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
                      <Clock className="h-3 w-3" />
                      {video.duration}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-200">
                      {video.title}
                    </h3>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Video player */}
      <Dialog open={activeVideo !== null} onOpenChange={(open) => !open && setActiveVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-0 bg-black gap-0 [&>button]:z-10 [&>button]:text-white">
          <DialogTitle className="sr-only">{activeVideo?.title}</DialogTitle>
          {activeVideo && (
            <video
              key={activeVideo.src}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              className="w-full aspect-video"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Videos;
