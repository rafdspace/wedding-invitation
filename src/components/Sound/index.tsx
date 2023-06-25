/** @jsxImportSource @emotion/react */
import React, { useEffect, useRef, useState } from "react";
import { stySoundWrapper } from "./styles";

const Sound = () => {
  const bgSound = require("./yellow.mp3");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(true);

  const playAudio = () => {
    setPlaying(!playing);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (playing) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [playing]);

  return (
    <div css={stySoundWrapper} onClick={playAudio}>
      <audio ref={audioRef} src={bgSound} hidden autoPlay />
      <div className="icon" />
      {!playing && <div className="off">\</div>}
    </div>
  );
};

export default Sound;
