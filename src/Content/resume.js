import Svg from '../Constants/Svg';

export const experience = [
    {
        title: 'Associate Game Programmer',
        company: 'Heavy Iron Studios',
        location: 'Manhattan Beach, CA',
        date: 'Jan. 2024 - Present',
        description: 'Contribute to internal 3D game projects by developing and enhancing core gameplay systems, UI/UX elements, VR player mechanics, and animation features using Blueprints and C++ in Unreal Engine 5.',
        listItems: [
            'Developed core VR player functionality to enable interaction with virtual vehicle controls and 3D user interface elements.',
            'Reported asset-related problems to the art team to resolve visual fidelity and animation issues found during development.',
            'Collaborated with the design team to gather requirements and create development road maps for new gameplay features.',
        ]
    },
    {
        title: 'Gameplay Programmer Intern',
        company: 'Psyonix',
        location: 'San Diego, CA',
        date: 'May - Aug. 2023',
        description: 'Worked on the game client team to develop and design player-facing gameplay mechanics for Psyonix’s upcoming title, using both Blueprints and C++ in Unreal Engine 5.',
        listItems: [
            'Developed skilled AI utilizing behavior trees to compete against novice players, delivering an immersive experience.',
            'Improved the player’s driving mechanics by implementing new features for the vehicle’s physics-based abilities.',
            'Exposed game assets to user-generated content tools for the Unreal Editor for Fortnite.',
            'Participated in playtesting sessions to provide feedback and identify bugs in gameplay mechanics.'
        ]
    },
    {
        title: 'Full Stack Engineer',
        company: 'JPMorgan Chase & Co.',
        location: 'Columbus, OH',
        date: 'Feb. 2020 - Apr. 2022',
        description: 'Focused on implementing front-end and back-end solutions using Java and JavaScript for the Community & Consumer Banking sector, enabling over 230,000 businesses to apply for payroll loans through the Paycheck Protection Program.',
        listItems: [
            'Utilized Spring and Apache Kafka to implement distributed, event-driven microservices.',
            'Developed secure REST controllers that allowed web service calls to safely communicate with back-end servers.',
            'Improve customer profile data retrieval time by creating query-performant Apache Cassandra database tables.',
            'Led back-end production deployments for new business requirements, framework version upgrades, and security updates.'
        ]
    },
    {
        title: 'Software Engineer Intern',
        company: 'JPMorgan Chase & Co.',
        location: 'Columbus, OH',
        date: 'June - Aug. 2019',
        description: 'Responsible for prototyping an artificial intelligence system that utilized network traffic data to predict transmission failures and determine network reliability patterns for internal file transfering tools.',
        listItems: [
            'Utilized AI models of IBM Watson Studio to generate inferences on internally produced data of MFT.',
            'Deployed a python-based Flask microservice that hosted a public endpoint to create data sets used for training and data processing of AI models.',
            'Setup continuous integration and deployment tools to ensure code quality and up-to-date releases.',
            'Followed test-driven development practices by writing test cases in Python’s Unittest framework.'
        ]
    },
    {
        title: 'Virtual Reality Environment Programmer',
        company: 'Ohio State University',
        location: 'Columbus, OH',
        date: 'Mar. – May 2018, Sept. – Dec. 2019',
        description: 'Recreated doctors’ offices in virtual reality, allowing medical professionals to preview how new equipment would fit into their workspace.',
        listItems: [
            'Simulated medical imaging equipment that allows users to take pictures and videos from a camera in the scene.',
            'Utilized render texture targets to display back to the user the perspective of the camera.',
            'Designed a back-end Node.js server to save image and video data received from the user to persistent storage.'
        ]
    },
    {
        title: 'Embedded Firmware Co-op',
        company: 'GE Appliances',
        location: 'Louisville, KY',
        date: 'Aug. - Dec. 2017, May - Aug. 2018',
        description: 'Developed C/C++ firmware for refrigeration and air conditioning products at a leading manufacturer of electronic appliances for homes and businesses.',
        listItems: [
            'Utilized Test-Driven Development practices to ensure high-quality, maintainable, and reliable code.',
            'Designed control algorithms for auger motors, cooling fans, and user interface LEDs in open and closed-loop configurations.',
            'Leveraged appliance testing benches to validate firmware changes before merging into the production code base.',
        ]
    }
];

export const skillGroups = [
    {
        title: 'Languages',
        borderClass: 'pastel-teal-border',
        items: [
            { name: 'C', Logo: Svg.CLanguage },
            { name: 'C++', Logo: Svg.CPlusPlus },
            { name: 'C#', Logo: Svg.CSharp },
            { name: 'Java', Logo: Svg.Java },
            { name: 'HTML', Logo: Svg.Html },
            { name: 'CSS', Logo: Svg.Css },
            { name: 'JavaScript', Logo: Svg.Javascript },
            { name: 'Python', Logo: Svg.Python },
            { name: 'Lua', Logo: Svg.Lua }
        ]
    },
    {
        title: 'Software',
        borderClass: 'pastel-green-border',
        items: [
            { name: 'Git', Logo: Svg.Git },
            { name: 'GitHub', Logo: Svg.Github },
            { name: 'Confluence', Logo: Svg.Confluence },
            { name: 'Jira', Logo: Svg.Jira },
            { name: 'Bitbucket', Logo: Svg.BitBucket },
            { name: 'Visual Studio', Logo: Svg.VsStudios },
            { name: 'IntelliJ IDEA', Logo: Svg.IntelliJ }
        ]
    },
    {
        title: 'Frameworks',
        borderClass: 'pastel-red-border',
        items: [
            { name: 'Spring', Logo: Svg.Spring },
            { name: 'Apache Kafka', Logo: Svg.Kafka },
            { name: 'React', Logo: Svg.ReactFramework },
            { name: 'Apache Cassandra', Logo: Svg.Cassandra }
        ]
    },
    {
        title: 'Game Engines',
        borderClass: 'pastel-purple-border',
        items: [
            { name: 'Unity', Logo: Svg.Unity },
            { name: 'Unreal Engine', Logo: Svg.Unreal },
            { name: 'MonoGame', Logo: Svg.MonoGame }
        ]
    },
    {
        title: 'Graphics',
        borderClass: 'pastel-orange-border',
        items: [
            { name: 'OpenGL', Logo: Svg.OpengGl },
            { name: 'WebGL', Logo: Svg.WebGl }
        ]
    }
];
