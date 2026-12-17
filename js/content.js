const libraryContent = {
    profile: {
        name: "Hoang",
        focus: "Particle & detector simulation",
        intro: "I use Geant4 and C++ to explore how particles interact with detectors. I share the code I make public and the setup notes I use along the way.",
        github: "https://github.com/hoang-vie",
        visual: {
            path: "images/cherenkov-illustration.webp",
            alt: "Blue light spreading inside a clear acrylic water tank",
            caption: "Cherenkov light in water · Concept illustration"
        }
    },
    projects: [
        {
            title: "Cherenkov Light Simulation",
            featured: true,
            tools: "Geant4 · C++",
            summary: "Simulating Cherenkov light production in a water tank made of transparent acrylic.",
            url: "https://github.com/hoang-vie/cerenkov"
        },
        {
            title: "Cosmic Muons in a TOF Detector",
            tools: "Geant4 · Detector simulation",
            summary: "Basic simulations of cosmic-ray muons in a time-of-flight detector for T2K.",
            url: "https://github.com/hoang-vie/geant4_muon_cosmic"
        },
        {
            title: "Geant4 Examples for Students",
            tools: "Geant4 · C++",
            summary: "A collection of Geant4 simulation projects for students.",
            url: "https://github.com/hoang-vie/geant4"
        }
    ],
    users: [
        { id: "hoang", name: "Hoang" }
    ],
    files: [
        {
            path: "project/Hoang/Install_Geant4.txt",
            title: "Geant4 Installation",
            summary: "Build and configure Geant4 v11.",
            user: "hoang"
        },
        {
            path: "project/Hoang/Install_ROOTCERN.txt",
            title: "CERN ROOT Installation",
            summary: "Install CERN ROOT v6 and configure the environment.",
            user: "hoang"
        },
        {
            path: "project/Hoang/Install_WSL.txt",
            title: "WSL Installation",
            summary: "Set up WSL 2 and configure a Linux distribution.",
            user: "hoang"
        },
        {
            path: "project/Hoang/Move_WSL.txt",
            title: "Move WSL to Another Drive",
            summary: "Export and reimport your Linux distribution on a different drive.",
            user: "hoang"
        },
        {
            path: "project/Hoang/Optimeze_data_wsl.txt",
            title: "Optimize WSL Storage & I/O",
            summary: "Manage storage and improve file access performance in WSL.",
            user: "hoang"
        }
    ]
};
