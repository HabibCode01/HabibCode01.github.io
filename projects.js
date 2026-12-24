const PROJECTS = [
  {
    "id": "adas",
    "title": "Advanced Driver Assistance Systems (ADAS)",
    "category": "AI & Computer Vision",
    "filters": [
      "ai"
    ],
    "mark": "CV",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/adas-01.webp",
    "summary": "Road-marking segmentation and Raspberry Pi inference.",
    "stack": [
      "CVAT",
      "Edge Impulse",
      "Python",
      "Google Colab",
      "Raspberry Pi"
    ],
    "overview": "Road markings change shape across frames. I prepared polygon labels for lane features and checked that they still matched the road after cropping.",
    "contributions": [
      "Cropped 380 road-marking images and adjusted their polygon coordinates before verifying the CVAT import.",
      "Prepared a separate set of 235 images with 527 polygons from four videos, split by source video.",
      "Worked on Raspberry Pi inference and the dashboard used to review detections."
    ],
    "note": "The dataset and embedded prototypes were part of my industrial training.",
    "zone": "ai",
    "label": "ADAS",
    "gallery": [
      "assets/projects/adas-02.webp",
      "assets/projects/adas-03.webp"
    ],
    "galleryCaptions": [
      "ADAS inference dashboard",
      "Prototype wiring and hardware assembly",
      "Vehicle light testing"
    ]
  },
  {
    "id": "pcb",
    "title": "AI PCB Inspection",
    "zone": "ai",
    "label": "AI PCB Inspection",
    "mark": "PCB",
    "filters": [
      "ai"
    ],
    "category": "AI & Computer Vision",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "stack": [
      "Edge Impulse",
      "Bounding boxes",
      "Dataset QA",
      "Embedded inference"
    ],
    "summary": "Finding missing components on printed circuit boards.",
    "overview": "A board with a component removed could still pass the inspection model. I compared complete and incomplete boards to trace where the detector was going wrong.",
    "contributions": [
      "Balanced images of fully assembled boards and boards with missing parts.",
      "Checked bounding boxes and component labels for consistency across samples.",
      "Investigated false positives and incorrect rejection labels, then checked the model export against the inference firmware."
    ],
    "note": "The focus was identifying detection errors and preparing repeatable inspection examples.",
    "image": "assets/projects/pcb-01.webp",
    "gallery": [
      "assets/projects/pcb-02.webp",
      "assets/projects/pcb-03.webp"
    ],
    "galleryCaptions": [
      "PCB inspection interface",
      "Annotated board dataset",
      "Model evaluation results"
    ]
  },
  {
    "id": "brake",
    "title": "AI Car Auto Brake",
    "zone": "ai",
    "label": "AI Car Auto Brake",
    "mark": "CAM",
    "filters": [
      "ai"
    ],
    "category": "AI & Computer Vision",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "stack": [
      "ESP32-CAM",
      "Edge Impulse",
      "Blynk",
      "Wi-Fi"
    ],
    "summary": "Traffic-light recognition for an automatic braking prototype.",
    "overview": "My part of the prototype was the vision pipeline. The camera needed to distinguish red, yellow and green signals while the vehicle was moving.",
    "contributions": [
      "Configured camera capture and a phone-accessible preview, then prepared bounding boxes for traffic lights and reviewed background images.",
      "Tested how cropping, lighting, input resolution and confidence thresholds affected missed signals and incorrect colours.",
      "Integrated an exported Edge Impulse model with ESP32-CAM firmware and sent the detected colour to Blynk over Wi-Fi."
    ],
    "note": "My tests covered camera inference and status reporting. Vehicle braking performance was outside my validation scope.",
    "image": "assets/projects/brake-01.webp",
    "gallery": [
      "assets/projects/brake-02.webp",
      "assets/projects/brake-03.webp",
      "assets/projects/brake-04.webp"
    ],
    "galleryCaptions": [
      "Automatic-braking research prototype",
      "Traffic light dataset and bounding boxes",
      "Edge Impulse training and evaluation",
      "Camera and track test setup"
    ]
  },
  {
    "id": "baby-seat",
    "title": "AI Baby Seat Monitor",
    "category": "AI & Computer Vision",
    "filters": [
      "ai"
    ],
    "mark": "AI",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/baby-seat-01.webp",
    "summary": "Seat occupancy monitoring with a camera and a load cell.",
    "stack": [
      "Raspberry Pi",
      "Python",
      "HX711",
      "Blynk",
      "Telegram"
    ],
    "overview": "I worked on a Raspberry Pi prototype that combines visual detection and weight readings to track driver and baby-seat occupancy.",
    "contributions": [
      "Prepared annotated images and reviewed model settings.",
      "Built a touchscreen calibration workflow with an adjustable weight threshold.",
      "Added separate occupancy states, a three-second confirmation window and remote updates through Blynk and Telegram."
    ],
    "note": "Load-cell stability and remote video playback still needed hardware checks.",
    "zone": "ai",
    "label": "Baby Seat Monitor",
    "gallery": [
      "assets/projects/baby-seat-02.webp"
    ],
    "galleryCaptions": [
      "Seat-monitor touchscreen interface",
      "Raspberry Pi and sensor wiring"
    ]
  },
  {
    "id": "irrigation",
    "title": "Smart Irrigation",
    "zone": "web",
    "label": "Smart Irrigation",
    "mark": "H2O",
    "filters": [
      "web",
      "iot"
    ],
    "category": "IoT Monitoring Dashboard",
    "tone": "#fae6cc",
    "status": "Industrial training",
    "stack": [
      "PHP",
      "Chart.js",
      "JavaScript",
      "CSS"
    ],
    "summary": "Water usage and environmental trends in one dashboard.",
    "overview": "Operators can compare historical water consumption with ambient conditions and inspect a seven-day usage outlook.",
    "contributions": [
      "Updated PHP endpoints to filter measurements by date range.",
      "Built interactive Chart.js views for historical comparisons and the seven-day outlook.",
      "Reworked the dashboard, login and history pages for smaller screens."
    ],
    "note": "I extended an existing web application during my industrial training.",
    "image": "assets/projects/irrigation-01.webp",
    "gallery": [
      "assets/projects/irrigation-02.webp",
      "assets/projects/irrigation-03.webp"
    ],
    "galleryCaptions": [
      "Plant and weather overview",
      "Water usage prediction and irrigation sessions",
      "Historical sensor readings"
    ],
    "mediaNote": "Selected screenshots from local project demonstrations."
  },
  {
    "id": "npk",
    "title": "NPK Soil Monitoring",
    "zone": "web",
    "label": "NPK Soil Monitoring",
    "mark": "NPK",
    "filters": [
      "web",
      "iot"
    ],
    "category": "IoT Monitoring Dashboard",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/npk-01.webp",
    "summary": "Interactive charts for soil nutrients, moisture and growing conditions.",
    "overview": "The dashboard brings nitrogen, phosphorus and potassium readings together with soil moisture, temperature and water level. A grower can compare nutrient changes with the conditions around the plants.",
    "stack": [
      "PHP",
      "Chart.js",
      "JavaScript",
      "CSS"
    ],
    "contributions": [
      "Updated the dashboard and history views for smaller screens.",
      "Made sensor trends easier to compare with interactive charts.",
      "Applied shared styles to the measurement panels and navigation."
    ],
    "note": "I worked on the web interface for an existing soil monitoring system.",
    "gallery": [
      "assets/projects/npk-02.webp",
      "assets/projects/npk-03.webp"
    ],
    "galleryCaptions": [
      "NPK and soil condition overview",
      "Nutrient trend analysis",
      "Sensor records and filters"
    ],
    "mediaNote": "Screenshots from a local demonstration using sample data; not live sensor or personal records."
  },
  {
    "id": "keytracer",
    "title": "KeyTracer",
    "zone": "web",
    "label": "KeyTracer",
    "mark": "KEY",
    "filters": [
      "web",
      "iot"
    ],
    "category": "IoT Monitoring Dashboard",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/keytracer-01.webp",
    "summary": "A digital key cabinet with RFID records and a checkout history.",
    "overview": "Staff need to see which keys are available and who last used a key. KeyTracer links an interactive key cabinet to user records and a transaction history.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "RFID"
    ],
    "contributions": [
      "Reworked the key cabinet view to make each key selectable.",
      "Added search, sorting and editing for RFID user records.",
      "Updated the layout of the dashboard and history pages for mobile use."
    ],
    "note": "The cabinet map displays sample key states in the current prototype; user management is backed by MySQL.",
    "gallery": [
      "assets/projects/keytracer-02.webp",
      "assets/projects/keytracer-03.webp"
    ],
    "galleryCaptions": [
      "Cabinet capacity and key status",
      "Interactive key matrix",
      "User registry"
    ],
    "mediaNote": "Screenshots from a local demonstration using sample data; not live sensor or personal records."
  },
  {
    "id": "fence",
    "title": "Smart Fence",
    "zone": "web",
    "label": "Smart Fence",
    "mark": "PIR",
    "filters": [
      "web",
      "iot"
    ],
    "category": "IoT Monitoring Dashboard",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/fence-01.webp",
    "summary": "Live motion detection and event history across two fence zones.",
    "overview": "Brief motion events can disappear between dashboard updates. The prototype keeps a recent detection visible long enough to register on the live view and records the event in its history.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "PIR sensors"
    ],
    "contributions": [
      "Built PHP endpoints to receive sensor updates and retrieve the latest controller state.",
      "Connected the two motion zones and temperature readings to the monitoring page.",
      "Built a history view for reviewing sensor events and supported hardware integration."
    ],
    "note": "I worked on the dashboard and API for the Smart Fencing prototype.",
    "gallery": [
      "assets/projects/fence-02.webp"
    ],
    "galleryCaptions": [
      "Temperature, humidity and PIR monitoring",
      "Sensor event history and export"
    ],
    "mediaNote": "Screenshots from a local demonstration using sample data; not live sensor or personal records."
  },
  {
    "id": "scale",
    "title": "Smart Scale",
    "zone": "web",
    "label": "Smart Scale",
    "mark": "KG",
    "filters": [
      "web",
      "iot"
    ],
    "category": "IoT Monitoring Dashboard",
    "tone": "#f6dfc2",
    "status": "Industrial training",
    "image": "assets/projects/scale-01.webp",
    "summary": "A connected scale with fingerprint-linked measurement history.",
    "overview": "The prototype links height and weight readings to a user profile. The web dashboard lets users review past sessions and see how their measurements change over time.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "Gemini"
    ],
    "contributions": [
      "Built PHP and MySQL workflows for recording measurement sessions.",
      "Connected the dashboard charts to each user’s measurement history.",
      "Integrated Gemini into the prototype and supported sensor integration."
    ],
    "note": "This was an industrial training prototype for recording and reviewing measurements.",
    "gallery": [
      "assets/projects/scale-02.webp",
      "assets/projects/scale-03.webp",
      "assets/projects/scale-04.webp"
    ],
    "galleryCaptions": [
      "Measurement overview and recent sessions",
      "Individual measurement trends",
      "Measurement session history",
      "User management"
    ],
    "mediaNote": "Screenshots from a local demonstration using sample data; not live sensor or personal records."
  },
  {
    "id": "cinema",
    "title": "Smartie Cinema Inventory",
    "zone": "web",
    "label": "Smartie Cinema",
    "mark": "CIN",
    "filters": [
      "web"
    ],
    "category": "Web Application",
    "tone": "#fae6cc",
    "status": "Industrial training",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive UI"
    ],
    "summary": "Stock and expiry tracking for cinema staff.",
    "overview": "The inventory tools needed to work on the cinema floor as well as in the admin office. I updated the manager interface and admin console.",
    "contributions": [
      "Reworked the inventory listing, manager registration and stock viewer.",
      "Added clearer indicators for low stock and approaching expiry dates.",
      "Built responsive navigation and shared page styles across the two interfaces."
    ],
    "note": "My contribution focused on the inventory interface and day-to-day usability.",
    "image": "assets/projects/cinema-01.webp",
    "gallery": [
      "assets/projects/cinema-02.webp",
      "assets/projects/cinema-03.webp",
      "assets/projects/cinema-04.webp"
    ],
    "galleryCaptions": [
      "Inventory manager dashboard",
      "Admin stock overview",
      "Category stock inspector",
      "Inventory item management"
    ],
    "mediaNote": "Selected screenshots from local project demonstrations."
  },
  {
    "id": "attendance",
    "title": "SAEM Face Attendance",
    "zone": "web",
    "label": "SAEM Face Attendance",
    "mark": "ID",
    "filters": [
      "web"
    ],
    "category": "Web Application",
    "tone": "#fae6cc",
    "status": "Industrial training",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "face-api.js",
      "Leaflet",
      "PWA",
      "GPS geofencing"
    ],
    "summary": "Face recognition and GPS-validated attendance through a mobile kiosk.",
    "overview": "Staff use face scans and office location checks for time-in and time-out. Administrators manage worker enrollment, attendance and inventory through a web portal.",
    "contributions": [
      "Integrated face enrollment (3+ samples), descriptor matching and server-side GPS geofencing via four PHP APIs.",
      "Designed worker, enrollment, office-zone and admin views for attendance and inventory management.",
      "Improved the mobile attendance PWA and resolved a mobile geolocation issue."
    ],
    "note": "The interface was developed during industrial training; this web portal is separate from the SLS mobile app.",
    "image": "assets/projects/attendance-01.webp",
    "gallery": [
      "assets/projects/attendance-02.webp",
      "assets/projects/attendance-03.webp",
      "assets/projects/attendance-04.webp"
    ],
    "galleryCaptions": [
      "Mobile face attendance kiosk",
      "Camera-based time-in scanning",
      "Face enrollment workflow",
      "Inventory management"
    ],
    "mediaNote": "Selected screenshots from local project demonstrations."
  },
  {
    "id": "sls",
    "title": "Smart Logging System (SLS)",
    "category": "Mobile App",
    "filters": [
      "mobile"
    ],
    "mark": "SLS",
    "tone": "#f1d6b8",
    "status": "Industrial training",
    "image": "",
    "summary": "An attendance app with offline queues, device integration and cloud reporting.",
    "stack": [
      "Flutter",
      "Dart",
      "Android",
      "BLE",
      "AWS",
      "PostgreSQL"
    ],
    "overview": "I built mobile workflows for employees and administrators, from face enrolment and offline punches to attendance reports.",
    "contributions": [
      "Developed employee invitations, face enrolment, flexible working-hour calculations and printable PDF reports.",
      "Integrated Flutter workflows with native Android Bluetooth, camera processing and secure storage.",
      "Worked with Amazon RDS for PostgreSQL, Cognito, API Gateway and Lambda. Built backup monitor packages for Raspberry Pi and Windows."
    ],
    "note": "Some physical Bluetooth transfer scenarios still needed device verification.",
    "zone": "mobile",
    "label": "Smart Logging System",
    "video": "assets/projects/sls-presentation.mp4",
    "videoPoster": "assets/projects/sls-video-poster.jpg",
    "videoTitle": "Smart Logging System (SLS) – app walkthrough"
  },
  {
    "id": "skelva",
    "title": "Skelva",
    "category": "Mobile App",
    "filters": [
      "mobile"
    ],
    "mark": "SK",
    "tone": "#f1d6b8",
    "status": "University project",
    "image": "assets/projects/skelva-01.webp",
    "summary": "A mobile marketplace with listings, checkout and order management.",
    "stack": [
      "Flutter",
      "Dart",
      "Firebase"
    ],
    "overview": "Skelva connects browsing, product listings and checkout in a Flutter app backed by Firebase.",
    "contributions": [
      "Built Flutter screens for product listings and ordering.",
      "Connected the app to Firebase and worked on role-based access.",
      "Worked on checkout and an in-app AI assistant."
    ],
    "note": "The app was developed as a university marketplace project.",
    "zone": "mobile",
    "label": "Skelva",
    "gallery": [
      "assets/projects/skelva-02.webp",
      "assets/projects/skelva-03.webp",
      "assets/projects/skelva-04.webp"
    ],
    "galleryCaptions": [
      "Home Dashboard & Trending Finds",
      "Live Commerce Stream View",
      "In-App Arcade Center Mini-Game",
      "Stripe Checkout & Payment Flow"
    ],
    "github": "https://github.com/HabibCode01/Skelva-Mobile-App"
  },
  {
    "id": "ular-nombor",
    "title": "Ular & Nombor",
    "category": "Game Development",
    "filters": [
      "game"
    ],
    "mark": "U+N",
    "tone": "#f1d9c7",
    "status": "Industrial training",
    "image": "",
    "summary": "A maths board game with physical dice and online multiplayer.",
    "stack": [
      "Python",
      "Raspberry Pi",
      "PixiJS",
      "Vosk",
      "Supabase"
    ],
    "overview": "I worked on a learning game for two to four players that combines webcam dice recognition and digital play.",
    "contributions": [
      "Supported webcam-based dice recognition and input through keyboard, touch and offline voice recognition.",
      "Worked on learning content spanning five Year 6 KSSR units and 26 subskills.",
      "Worked on Android and room-code multiplayer flows, including host-authoritative turns and board consistency testing."
    ],
    "note": "The game covers five Year 6 KSSR units and 26 maths subskills.",
    "zone": "game",
    "label": "Ular & Nombor",
    "video": "assets/projects/ular-nombor-demo.mp4",
    "videoPoster": "assets/projects/ular-nombor-poster.jpg",
    "videoTitle": "Ular & Nombor – gameplay demo"
  },
  {
    "id": "roblox-workshop",
    "title": "Roblox Electronics Workshop",
    "category": "Game Development",
    "filters": [
      "game"
    ],
    "mark": "RW",
    "tone": "#f1d9c7",
    "status": "Industrial training",
    "image": "",
    "summary": "A game about building circuits and completing workshop contracts.",
    "stack": [
      "Roblox Studio",
      "Luau",
      "Game logic",
      "Data persistence"
    ],
    "overview": "Players pick up components, build circuits and check their work against a blueprint.",
    "contributions": [
      "Implemented gameplay logic for breadboard and circuit validation, blueprints and learning activities.",
      "Worked on Build Mode, shop and inventory features.",
      "Added server-side purchase validation and persistence, and tested key player workflows."
    ],
    "note": "My role focused on gameplay programming and testing.",
    "zone": "game",
    "label": "Electronics Workshop",
    "video": "assets/projects/roblox-demo.mp4",
    "videoPoster": "assets/projects/roblox-video-poster.jpg",
    "videoTitle": "Roblox Electronics Workshop – gameplay demo"
  },
  {
    "id": "pengembaraan-aksara",
    "title": "Pengembaraan Aksara",
    "category": "Game Development",
    "filters": [
      "game"
    ],
    "mark": "PA",
    "tone": "#f1d9c7",
    "status": "Final-year project",
    "image": "assets/projects/pengembaraan-aksara-01.webp",
    "summary": "A Bahasa Melayu word-building RPG for Android.",
    "stack": [
      "Unity",
      "C#",
      "Android",
      "JSON",
      "Google Cloud TTS"
    ],
    "overview": "Players build Bahasa Melayu words in turn-based battles and hear pronunciations through text-to-speech.",
    "contributions": [
      "Implemented turn-based combat, dictionary validation and local JSON save functionality.",
      "Integrated text-to-speech and refined the mobile user interface.",
      "Completed 14 functional alpha scenarios and conducted beta testing with 29 Form 3 students."
    ],
    "note": "All 14 functional alpha scenarios passed. Feedback from 29 students highlighted mobile layout improvements.",
    "zone": "game",
    "label": "Pengembaraan Aksara",
    "gallery": [
      "assets/projects/pengembaraan-aksara-02.webp",
      "assets/projects/pengembaraan-aksara-03.webp",
      "assets/projects/pengembaraan-aksara-04.webp"
    ],
    "galleryCaptions": [
      "Main Menu — Pengembaraan Aksara",
      "World Map — Kesultanan Melaka",
      "Turn-Based Word Combat Grid",
      "Treasure Reward — Keris Taming Sari"
    ],
    "video": "assets/projects/pengembaraan-aksara-demo.mp4",
    "videoPoster": "assets/projects/pengembaraan-aksara-poster.jpg",
    "videoTitle": "Pengembaraan Aksara – gameplay demo (in-game audio)",
    "github": "https://github.com/HabibCode01/Pengembaraan-Aksara"
  },
  {
    "id": "veggie-vanguard",
    "title": "Veggie Vanguard",
    "category": "Game Development",
    "filters": [
      "game"
    ],
    "mark": "VV",
    "tone": "#e6e8c8",
    "status": "University project",
    "image": "assets/projects/veggie-vanguard-01.webp",
    "gallery": [
      "assets/projects/veggie-vanguard-02.webp",
      "assets/projects/veggie-vanguard-03.webp",
      "assets/projects/veggie-vanguard-04.webp"
    ],
    "galleryCaptions": [
      "3D Boss Battle — Rot King Arena",
      "Village Exploration",
      "Enemy Encounter",
      "AI-Powered NPC Dialogue"
    ],
    "github": "https://github.com/HabibCode01/Veggie-Vanguard",
    "summary": "A 3D turn-based RPG in Unity 6 with five-character party switching and AI-powered NPCs.",
    "stack": [
      "Unity 6",
      "C#",
      "NavMesh",
      "OpenAI GPT",
      "Whisper",
      "Text-to-Speech"
    ],
    "overview": "Veggie Vanguard is a 3D turn-based RPG built in Unity 6 featuring five-character party switching, village exploration, boss battles, and voice-enabled AI NPC dialogue.",
    "contributions": [
      "Implemented five-character party switching, exploration, turn-based attacks, skills, ultimates and boss battles.",
      "Integrated 16 NPC instances with AI-generated dialogue, Whisper voice input and text-to-speech.",
      "Configured four build scenes, enemy AI, portals, HUD and tutorials; packaged a Windows PC build."
    ],
    "note": "Developed as a 3D turn-based RPG in Unity 6 and packaged as a Windows PC build.",
    "zone": "game",
    "label": "Veggie Vanguard"
  }
];
