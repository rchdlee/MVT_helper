import mediaInfoFactory from "mediainfo.js";
import wasmUrl from "mediainfo.js/MediaInfoModule.wasm?url";

const getVideoMetadata = async (file) => {
  const mediaInfo = await mediaInfoFactory({
    format: "object",
    locateFile: () => wasmUrl,
  });

  try {
    const result = await mediaInfo.analyzeData(
      file.size,
      async (chunkSize, offset) => {
        const buffer = await file
          .slice(offset, offset + chunkSize)
          .arrayBuffer();

        return new Uint8Array(buffer);
      },
    );

    const videoTrack = result.media?.track.find(
      (track) => track["@type"] === "Video",
    );

    if (!videoTrack) {
      throw new Error("No video track found.");
    }

    console.log("Full video metadata:", videoTrack);

    return {
      fps: Number(videoTrack.FrameRate),
      frameCount: Number(videoTrack.FrameCount),
      frameRateMode: videoTrack.FrameRate_Mode,
      durationSec: Number(videoTrack.Duration),
      width: Number(videoTrack.Width),
      height: Number(videoTrack.Height),
    };
  } finally {
    mediaInfo.close();
  }
};

export default getVideoMetadata;
