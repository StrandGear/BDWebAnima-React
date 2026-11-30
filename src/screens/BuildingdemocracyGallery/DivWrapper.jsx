import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./style.css";
import { DesktopLayout } from "../../DesktopLayout";
import { fetchApprovedTestimonies } from "../../services/testimonyService";
// import { fetchVideoUrls } from "../../services/videoService";

const YOUTUBE_EMBED_URLS = {
  bd_video: "https://www.youtube.com/embed/kX_rK7IElps?autoplay=1&rel=0",
  ri_video: "https://www.youtube.com/embed/SmDjDmjwr9s?autoplay=1&rel=0",
};

export const VideoModal = ({ setActiveView, videoKey = "bd_video" }) => {
  const embedUrl = YOUTUBE_EMBED_URLS[videoKey] || YOUTUBE_EMBED_URLS.bd_video;

  return (
    <div className="video-modal-backdrop" onClick={() => setActiveView("game")}>
      <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
        <button 
          className="video-modal-close" 
          onClick={() => setActiveView("game")}
          aria-label="Close"
        >
          ✕
        </button>

        <iframe
          src={embedUrl}
          title={videoKey === "ri_video" ? "Remote Island Video" : "Building Democracy Video"}
          className="popup-video-element"
          style={{ width: "100%", height: "100%", aspectRatio: "16 / 9", border: "none" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
};

const GalleryCard = ({ testimony }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!testimony) return null;

  return (
    <div
      className="card-item"
      onClick={() => setIsFlipped((f) => !f)}
      style={{ cursor: "pointer" }}
    >
      <div className={`testimony-flip-inner ${isFlipped ? "is-flipped" : ""}`}>
        {/* FRONT: image + org name only */}
        <div
          className="testimony-flip-front"
          style={
            testimony.imageUrl
              ? { backgroundImage: `url(${testimony.imageUrl})` }
              : undefined
          }
        >
          {/* <div className="testimony-text-block">
            <p className="card-text">
              <span className="card-school">{testimony.orgaName}</span>
            </p>
          </div> */}
        </div>

        {/* BACK: shaded color + each team's testimony */}
        <div className="testimony-flip-back">
          <div className="testimony-text-block">
            <p className="card-text">
              {/* <span className="card-school">{testimony.orgaName}</span> */}
            </p>
            {testimony.teams
              .filter((team) => team.text)
              .map((team) => (
                <p className="card-text" key={team.teamId}>
                  {team.text}
                </p>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const DivWrapper = () => {
  const [testimonies, setTestimonies] = useState([]);
  // Declaring state fixes ReferenceError: activeView is not defined
  const [activeView, setActiveView] = useState("game");

  useEffect(() => {
    let cancelled = false;
    fetchApprovedTestimonies().then((data) => {
      if (!cancelled) setTestimonies(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <DesktopLayout>
      <div className="div-wrapper">
        <div className="buildingdemocracy-3">
          <div className="overlap-group-3">
          <Link 
                        to="https://nsdok.de/Start" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="Zur Startseite" 
                        className="NS-dok-logo-4" 
                      />
            {/* Top Domain Toggle (Matches BuildingDemocracyDesktop position) */}
            <a
              className="schalter-mit-3"
              href={
                window.location.hostname === "localhost" ||
                window.location.hostname === "127.0.0.1"
                  ? "/ri"
                  : "https://remote-island.de"
              }
            >
              <div className="text-wrapper-22">BUILDING DEMOCRACY</div>
              <div className="text-wrapper-23">REMOTE ISLAND</div>
              <div className="schalter-4">
                <div className="rechteck-13" />
                <div className="uncheck-4" />
              </div>
            </a>
            
            {/* 1. Nav Panel with clean horizontal layout */}
            <div className="auto">
              <Link 
                className="text-wrapper-26" 
                to="/buildingdemocracy-start" 
                state={{ activeView: "mitwirkende" }}
              >
                Mitwirkende
              </Link>

              <Link 
                className="text-wrapper-27" 
                to="/buildingdemocracy-start" 
                state={{ activeView: "impressum" }}
              >
                Impressum
              </Link>

              {/* Video button participates in standard flex layout */}
              <button 
                className="video-nav-btn" 
                onClick={() => setActiveView("video")}
              >
                Video
              </button>

              <a 
                href="/Anleitung.pdf" 
                download="Anleitung.pdf" 
                className="spielaleitung-3"
              >
                Spielanleitung<br />Download
              </a>
              {/* Direct Datenschutz PDF Download Link */}
              <a 
                href="/Datenschutz.pdf" 
                download="Datenschutz.pdf" 
                className="spielaleitung-3"
              >
                Datenschutz<br />Download
              </a>
            </div>

            {/* 2. "Ansicht ändern" Button */}
            <Link className="gruppe-28" to="/buildingdemocracy-start">
              <div className="gruppe-29">
                <div className="rechteck-14" />
                <div className="rechteck-15" />
                <div className="rechteck-16" />
                <div className="rechteck-17" />
              </div>
              <div className="text-wrapper-28">Ansicht ändern</div>
            </Link>

            {/* Cards Grid */}
            <div className="cards-grid">
              {testimonies.map((testimony) => (
                <GalleryCard key={testimony.sessionId} testimony={testimony} />
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Video Popup Modal */}
        {activeView === "video" && (
          <VideoModal setActiveView={setActiveView} />
        )}
      </div>
    </DesktopLayout>
  );
};