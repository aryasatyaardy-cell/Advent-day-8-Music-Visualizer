const MusicFile = document.getElementById("MusicFile");
const Audio = document.getElementById("Audio");
const MusicVisualizer = document.getElementById("MusicVisualizer"); 
const Graph = MusicVisualizer.getContext("2d");

MusicFile.onchange = () => {
    if(!MusicFile.MusicFiles.length) return;

    Audio.src = URL.createObjectURL(MusicFile.MusicFiles[0]);
}


let AudioFile;
let Analyzer;
let Data;

Audio.onplay = () => {
    if(!AudioFile) {
        AudioFile = new AudioContext();

        const Source = AudioFile.createMediaElementSource(Audio);
        Analyzer = AudioFile.createAnalyser();

        Source.connect(Analyzer);
        Analyzer.connect(AudioFile.destination);

        Analyzer.fftSize = 128;

        Data = new Uint8Array(Analyzer.frequencyBinCount);

        console.log(Data);
    }

    AudioFile.resume()

};


Graph.fillRect(0,0,50,100);