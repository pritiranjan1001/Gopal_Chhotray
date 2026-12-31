import Image from "next/image";
import { radioVideos } from "@/content/radio";

export function RadioVideos() {
  return (
    <section className="radio-videos" aria-labelledby="radio-youtube">
      <div className="site-wrap">
        <div className="radio-videos-head">
          <h2 id="radio-youtube">YouTube</h2>
          <p>[YouTube links to be supplied]</p>
        </div>
        <ul className="radio-video-grid">
          {radioVideos.map((video, index) => {
            const body = (
              <>
                <span className="radio-video-thumb">
                  <Image
                    src={video.src}
                    alt={video.alt}
                    width={video.width}
                    height={video.height}
                    sizes="(min-width: 1040px) 24rem, (min-width: 760px) 46vw, 100vw"
                    preload={index === 0}
                    className="radio-video-image"
                  />
                  <span className="radio-video-play" aria-hidden="true" />
                </span>
                <span className="radio-video-copy">
                  <span className="radio-video-title">{video.title}</span>
                  {video.detail ? (
                    <span className="radio-video-detail">{video.detail}</span>
                  ) : null}
                  {video.youtubeUrl ? (
                    <span className="radio-video-link">Watch on YouTube</span>
                  ) : null}
                </span>
              </>
            );

            return (
              <li key={video.slug} className="radio-video">
                {video.youtubeUrl ? (
                  <a href={video.youtubeUrl} rel="noreferrer">
                    {body}
                  </a>
                ) : (
                  <article>{body}</article>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
