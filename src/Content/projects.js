import Images from '../Constants/Images.js';

// kind sets the color of a tag: 'language', 'graphics', 'library' or 'engine'
export const projectGroups = [
    {
        title: "Professional Titles",
        projects: [
            {
                title: "Rocket Racing",
                description: "A supersonic arcade racer that lets players drift, fly, and boost with their friends through an ever-growing selection of tracks.",
                tags: [
                    { text: "Unreal Engine 5", kind: 'engine' }
                ],
                image: Images.RocketRacing,
                imageAlt: "RocketRacing"
            },
            {
                title: "The Outer Worlds: Spacer's Choice Edition",
                description: "Led development of frag, corrosive, and shock grenades, a feature backported from The Outer Worlds 2, spanning gameplay mechanics, UI, and AI reactions. Also resolved gameplay, quest, visual, and performance bugs for the game's update.",
                tags: [
                    { text: "C++", kind: 'language' },
                    { text: "Blueprints", kind: 'language' },
                    { text: "Unreal Engine 4", kind: 'engine' }
                ],
                image: Images.SpacersChoice,
                imageAlt: "The Outer Worlds: Spacer's Choice Edition"
            }
        ]
    },
    {
        title: "Team Projects",
        projects: [
            {
                title: "Dodge Brawl",
                description: "A 2D competitive dodgeball game developed with a custom C++ engine, where players compete to be the last person standing.",
                tags: [
                    { text: "C++", kind: 'language' },
                    { text: "OpenGL", kind: 'graphics' },
                    { text: "GLFW", kind: 'library' },
                    { text: "ImGui", kind: 'library' }
                ],
                image: Images.DodgeBrawl,
                imageAlt: "DodgeBrawl"
            },
            {
                title: "Dungeons of Avarice",
                description: "A cooperative roguelike where players explore procedurally generated dungeons, gathering deadly weapons, powerful spells, and valuable loot",
                tags: [
                    { text: "C#", kind: 'language' },
                    { text: "Unity", kind: 'engine' }
                ],
                image: Images.DungeonsOfAvarice,
                imageAlt: "DungeonsOfAvarice"
            },
            {
                title: "Portal Mario",
                description: "A reimagining of the classic Super Mario Bros. for the NES, featuring mechanics inspired by Portal. Players can not only jump on Goombas and Koopa Troopas but also use a portal gun to solve puzzles and navigate the world in innovative ways!",
                tags: [
                    { text: "C#", kind: 'language' },
                    { text: "MonoGame", kind: 'engine' }
                ],
                image: Images.PortalMario,
                imageAlt: "PortalMario"
            }
        ]
    },
    {
        title: "Personal Works",
        projects: [
            {
                title: "Skeletal Animation",
                description: "Created a 3D animation system in my custom game engine that interpolates between keyframes to animate complex models with numerous bones.",
                tags: [
                    { text: "C++", kind: 'language' },
                    { text: "OpenGL", kind: 'graphics' },
                    { text: "Assimp", kind: 'library' },
                    { text: "GLFW", kind: 'library' },
                    { text: "ImGui", kind: 'library' }
                ],
                image: Images.SkeletalAnimation,
                imageAlt: "Skeletal Animation"
            },
            {
                title: "CPU Ray Tracer",
                description: "Developed an offline CPU ray tracer that renders BRDF-based lighting, supporting material properties such as specular, transmission, shininess, refraction, and diffuse. It also accommodates arbitrarily shaped lights and depth of field effects.",
                tags: [
                    { text: "C++", kind: 'language' },
                    { text: "Assimp", kind: 'library' }
                ],
                image: Images.RayTracer,
                imageAlt: "RayTracer"
            },
            {
                title: "Fractal Raymacher",
                description: "Implemented WebGL fragment shaders using raymarching and signed distance functions to generate 3D Mandelbulb fractals.",
                tags: [
                    { text: "JavaScript", kind: 'language' },
                    { text: "WebGL", kind: 'graphics' }
                ],
                image: Images.MandelBuld,
                imageAlt: "Mandelbulb"
            },
            {
                title: "Boids Birds",
                description: "Utilized the Boids algorithm and a custom 2D animation system to develop an interactive application that simulates natural bird flocking behavior, with support for Google VR Cardboard glasses for an enhanced immersive experience.",
                tags: [
                    { text: "JavaScript", kind: 'language' },
                    { text: "WebGL", kind: 'graphics' },
                    { text: "WebVR", kind: 'graphics' }
                ],
                image: Images.BoidsBirds,
                imageAlt: "BoidsBirds"
            }
        ]
    }
];
