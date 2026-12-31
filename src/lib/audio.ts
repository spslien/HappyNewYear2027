import { Howl } from "howler";

export function createAmbientLoop(onError: (message: string) => void) {
  return new Howl({
    src: [`${import.meta.env.BASE_URL}audio/ambient-loop.wav`],
    format: ["wav"],
    loop: true,
    preload: false,
    volume: 0.3,
    onloaderror: (_soundId, error) => onError(`The ambient track could not be loaded: ${error}`),
    onplayerror: (_soundId, error) => onError(`The ambient track could not start: ${error}`),
  });
}
