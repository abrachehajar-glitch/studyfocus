import React, { useState, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';
import './MusicPlayer.css';

const tracks = [
  { id: 1, title: 'Deep Focus Ambient', artist: 'FocusFlow', url: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3' },
  { id: 2, title: 'Lofi Study Beats', artist: 'FocusFlow', url: 'https://cdn.pixabay.com/audio/2022/04/27/audio_307fb8801d.mp3' },
  { id: 3, title: 'Binaural Alpha Waves', artist: 'FocusFlow', url: 'https://cdn.pixabay.com/audio/2021/08/09/audio_dc39bde80a.mp3' }
];

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 50);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play(), 50);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="music-player-widget">
      <div className="player-header">
        <Music size={16} />
        <span>Focus Sounds</span>
      </div>
      
      <div className="player-content">
        <div className="album-art">
          <div className="art-placeholder">
            <Music size={24} color="var(--primary-color)" />
          </div>
        </div>

        <div className="track-info">
          <h4>{tracks[currentTrack].title}</h4>
          <p>{tracks[currentTrack].artist}</p>
        </div>
        
        <div className={`visualizer ${isPlaying ? 'playing' : ''}`}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={tracks[currentTrack].url} 
        onEnded={nextTrack}
        loop={false}
      />

      <div className="player-controls">
        <button className="control-btn" onClick={prevTrack}><SkipBack size={18} /></button>
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button className="control-btn" onClick={nextTrack}><SkipForward size={18} /></button>
        <button className="control-btn mute-btn" onClick={toggleMute}>
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;
