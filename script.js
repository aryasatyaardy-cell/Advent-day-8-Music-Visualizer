const MusicFile = document.getElementById("MusicFile");
const AudioOutput = document.getElementById("AudioOutput");
const MusicVisualizer = document.getElementById("MusicVisualizerTopLeft"); 
const Graph = MusicVisualizer.getContext("2d");

MusicFile.onchange = () => {
    if(!MusicFile.files.length) return;

    AudioOutput.src = URL.createObjectURL(MusicFile.files[0]);
}


let AudioFile;
let Analyzer;
let Data;

AudioOutput.onplay = () => {
    if(!AudioFile) {
        AudioFile = new AudioContext();

        const Source = AudioFile.createMediaElementSource(AudioOutput);
        Analyzer = AudioFile.createAnalyser();

        Source.connect(Analyzer);
        Analyzer.connect(AudioFile.destination);

        Analyzer.fftSize = 128;
        Analyzer.smoothingTimeConstant = 0.68;

        Data = new Uint8Array(Analyzer.frequencyBinCount);
        
        DrawBars();
    }

    AudioFile.resume()

};

Graph.fillStyle = "#43b0ff";
Graph.shadowColor = "#D1DFF6";
Graph.shadowBlur = 10;
Graph.fillRect();

function DrawBars() {
    Analyzer.getByteFrequencyData(Data);

    Graph.clearRect(0, 0, MusicVisualizer.width, MusicVisualizer.height);

    const BarWidth = MusicVisualizer.width / Data.length;

    for (let i = 0; i < Data.length; i++) {
        const BarHeight = (Data[i] / 255) * 800;

        const Top = BarHeight - (BarHeight/2.5)

        Graph.fillRect (
            i * BarWidth,
            MusicVisualizer.height - BarHeight,
            BarWidth - 1,
            BarHeight
        );

        
    }

    requestAnimationFrame(DrawBars);
}