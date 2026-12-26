const projects = [

    // ========================================
    // INNOVATION & R&D
    // ========================================

    {
        id: 'marco',
        title: 'MARCO Humanoid Robot',
        image: 'images/marco.jpg',

gallery: [
    'images/marco-1.jpg',
],

        category: ['Innovation & R&D'],
        status: 'IN DEVELOPMENT',

        summary: 'An intelligent upper-body humanoid robot.',

        details: `
        A multi-finger mechanical robotic hand designed
        to replicate human hand movements using servo
        motors, tendon mechanisms and real-time
        camera-based gesture recognition.

        <br><br>

        The system uses OpenCV and MediaPipe to track
        human finger movements and control the robotic
        hand through a microcontroller.

        <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
    `,
        

        tags: [
            'Raspberry Pi 5',
            'Teensy',
            'Servo Control',
            'Artificial Intelligence'
        ],

        focus: [
            'Humanoid mechanical design',
            'Human-robot interaction',
            'Coordinated servo control',
            'Conversational AI'
        ]
    },

    {
        id: 'warp',
        title: 'No-Warp',
        image: 'images/no-warp.jpg',
        category: ['Innovation & R&D'],
        status: 'SHORTLISTED',

        summary: 'An ABS 3D printing bed-adhesion solution.',

        details: `
        No-Warp addresses the problem of material warping during ABS 3D printing
        by investigating improved print bed adhesion. The project was shortlisted
        by Yukti Foundation.
        <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
        `,

        tags: [
            '3D Printing',
            'ABS',
            'Fusion 360',
            'Product Development'
        ],

        focus: [
            'Bed adhesion optimization',
            'Material warping prevention',
            'Manufacturing experimentation'
        ]
    },

    {
        id: 'lifi',
        title: 'Li-Fi Optical Data Transfer',
        image: 'images/lifi.jpg',
        category: ['Innovation & R&D'],

        summary: 'Wireless data transmission using light.',

        details: `
        A light-based wireless communication prototype designed to transmit
        information through optical signals instead of conventional
        radio-frequency communication.
         <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
        `,

        tags: [
            'Optical Communication',
            'Embedded Systems',
            'Signal Processing'
        ],

        focus: [
            'Light-based data transmission',
            'Optical signal detection',
            'Wireless communication'
        ]
    },

    {
        id: 'vision',
        title: 'AI Face Recognition System',
        image: 'images/vision.jpg',
gallery: [
    'images/vision-1.jpg',
],   

        category: ['Innovation & R&D'],

        summary: 'An intelligent facial recognition system.',

        details: `A computer vision system designed to detect and recognize human faces
         using camera input, machine learning and embedded computing.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
        `,

        tags: [
            'Python',
            'OpenCV',
            'Raspberry Pi',
            'Computer Vision'
        ],

        focus: [
            'Face detection and recognition',
            'Camera integration',
            'Automated attendance'
        ]
    },

    {
        id: 'hand',
        title: 'Anthropomorphic Robotic Hand',
        image: 'images/hand.jpg',
        category: ['Innovation & R&D'],

        summary: 'A tendon-driven robotic hand replicating human finger movements.',

        details: `A multi-finger mechanical hand developed to replicate human hand
         kinematics and actuation using servo motors, tendon mechanisms and
          camera-based gesture recognition.
           <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
          `,

        tags: [
            'Arduino',
            'MediaPipe',
            'Servo Motors',
            '3D Printing'
        ],

        focus: [
            'Human hand kinematics',
            'Tendon-driven actuation',
            'Gesture recognition',
            'Mechanical prototyping'
        ]
    },


    // ========================================
    // ROBOTICS & ANIMATRONICS
    // ========================================

    {
        id: 'michael',
        title: 'Michael the Robot',
        image: 'images/michael.jpg',
        category: ['Robotics & Animatronics'],

        summary: 'A realistic animatronic eye mechanism.',

        details: `Michael is a 3D-printed animatronic eye mechanism driven by
         servo motors to achieve realistic eye movements.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'Animatronics',
            'Servo Motors',
            '3D Printing',
            'Mechanical Design'
        ],

        focus: [
            'Realistic eye movement',
            'Servo-driven mechanisms',
            'Animatronic design'
        ]
    },

    {
        id: 'jammy',
        title: 'Jammy the Robot',
        image: 'images/jammy.jpg',
        category: ['Robotics & Animatronics'],

        summary: 'A four-degree-of-freedom robot.',

        details: `Jammy is a 4-DOF robotic platform integrated with a front-mounted
         ultrasonic sensor for environmental sensing.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            '4-DOF',
            'Arduino',
            'Ultrasonic Sensor',
            'Motion Control'
        ],

        focus: [
            'Coordinated robotic movement',
            'Distance sensing',
            'Robot control'
        ]
    },

    {
        id: 'spherical',
        title: 'Spherical Bot',
        image: 'images/spherical-bot.jpg',
        category: ['Robotics & Animatronics'],

        summary: 'A spherical robot with an internal drive mechanism.',

        details: `A ball-shaped robotic platform that uses internal drive mechanics
         to achieve locomotion and directional movement.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'Mechanical Design',
            'Motor Control',
            'Robotics',
            'Locomotion'
        ],

        focus: [
            'Internal drive mechanisms',
            'Spherical locomotion',
            'Motion control'
        ]
    },

    {
        id: 'line',
        title: 'Line Following Robot',
        image: 'images/lfr.jpg',
        category: ['Robotics & Animatronics'],
        status: '3X COMPETITION WINNER',

        summary: 'A high-speed autonomous line-tracking robot.',

        details: `An autonomous competition robot using infrared sensors and motor control
         to achieve precise and high-speed path tracking.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'Arduino',
            'PID Control',
            'IR Sensors',
            'Motor Driver'
        ],

        focus: [
            'PID tuning',
            'Sensor calibration',
            'Autonomous navigation',
            'High-speed path tracking'
        ]
    },

    {
        id: 'soccer',
        title: 'Robo-Soccer Bot',
        image: 'images/robo-soccer.jpg',
        category: ['Robotics & Animatronics'],

        summary: 'A competitive mobile robot for robotic soccer.',

        details: `A mobile robotic platform designed for competitive robot soccer,
         focusing on speed, maneuverability, directional control and ball manipulation.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'Motor Control',
            'RC Systems',
            'Embedded Systems',
            'Mechanical Design'
        ],

        focus: [
            'Robot maneuverability',
            'Motor response',
            'Ball manipulation'
        ]
    },


    // ========================================
    // IoT, EMBEDDED & HEALTH TECH
    // ========================================

    {
        id: 'health',
        title: 'Women Health Stress Level Kit',
        image: 'images/physiokit.jpg',
        category: ['IoT, Embedded & Health Tech'],

        summary: 'A health-focused stress monitoring prototype.',

        details: `A healthcare-oriented monitoring kit developed to explore stress-level
         monitoring through electronic sensing and embedded systems.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'Healthcare',
            'Sensors',
            'Embedded Systems'
        ],

        focus: [
            'Health monitoring',
            'Sensor integration',
            'Electronic prototyping'
        ]
    },

    {
        id: 'home',
        title: 'Smart Home Automation',
        image: 'images/home.jpg',
        category: ['IoT, Embedded & Health Tech'],

        summary: 'An IoT-based household appliance control system.',

        details: `A connected home automation system designed to control electrical appliances
         using microcontrollers, relay modules and wireless communication.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'ESP32',
            'IoT',
            'Wi-Fi',
            'Relay Module',
            'Alexa'
        ],

        focus: [
            'Wireless appliance control',
            'IoT connectivity',
            'Home automation'
        ]
    },

    {
        id: 'sos',
        title: 'Automatic Emergency SOS System',
        image: 'images/sos.jpg',
        category: ['IoT, Embedded & Health Tech'],

        summary: 'An automated emergency alert system.',

        details: `An embedded safety system designed to trigger emergency calls and messages when activated.
         <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
        `,

        tags: [
            'GSM',
            'Embedded Systems',
            'Communication',
            'Automation'
        ],

        focus: [
            'Emergency alerts',
            'Call and message automation',
            'Wireless communication'
        ]
    },

    {
        id: 'doorlock',
        title: 'Smart Door Lock System',
        image: 'images/door-lock.jpg',
        category: ['IoT, Embedded & Health Tech'],

        summary: 'An automated electronic access control system.',

        details: `A smart locking mechanism designed to provide electronic access control
         through RFID authentication and embedded hardware.
          <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
         `,

        tags: [
            'RFID',
            'ESP32',
            'RC522',
            'Access Control'
        ],

        focus: [
            'RFID authentication',
            'Electronic locking',
            'Embedded control'
        ]
    },
        {
    id: 'chronowash',

    title: 'ChronoWash IoT',

    image: 'images/chronowash.jpg',

    category: ['Innovation & R&D'],

    status: 'PROVISIONAL PATENT FILED',

    summary: 'A low-cost, retrofit IoT system for monitoring hand hygiene compliance in hospital environments.',

    details: `
        ChronoWash IoT is a healthcare-focused innovation
        designed to address the challenges of monitoring
        hand hygiene compliance in hospitals.

        <br><br>

        The system uses a dual-node architecture consisting
        of a Sink Node and a Bedside Node. It correlates
        timestamped hand hygiene events with patient-contact
        events to infer compliance across the WHO Five
        Moments of Hand Hygiene.

        <br><br>

        An on-premise backend processes and stores data,
        providing a compliance monitoring dashboard and
        reports without relying on cloud infrastructure.

        <br><br>

        The project aims to improve hand hygiene compliance
        through affordable, scalable and retrofit-compatible
        IoT technology.

        <br><br>

        <strong>My Role:</strong> Software Development

        <br><br>

        <strong>Intellectual Property:</strong>
        Provisional patent filed on July 11, 2026.
         <br><br>

        <a href="https://drive.google.com/drive/folders/1VaJeHbAQP4nWEPRYjH1nOJjLR_yqaWTT"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">

            Watch Project Video ↗

        </a>
    `,

    tags: [
        'Internet of Things',
        'NFC Technology',
        'Embedded Systems',
        'Timestamp Correlation',
        'On-Premise Backend',
        'Data Analytics',
        'Healthcare Technology'
    ],

    focus: [
        'Dual-node IoT architecture',
        'Hand hygiene event monitoring',
        'Staff and patient identification',
        'Timestamp correlation and data processing',
        'Real-time LED feedback',
        'Compliance dashboard development',
        'Data privacy and local server integration',
        'Low-cost retrofit system design'
    ]
},

    {
        id: 'qrsr',
        title: 'QRSR — Quick Response Share Receive',
        image: 'images/qrsr.jpg',
        category: ['IoT, Embedded & Health Tech'],

        summary: 'A QR-based cross-device file-sharing platform.',

        details: `
    QRSR is a QR-based wireless file-sharing platform
    that enables file transfers between computers
    and mobile devices.

    <br><br>

    <a href="https://qrsr-v3-staging.qrsr.workers.dev/"
       target="_blank"
       rel="noopener noreferrer"
       class="project-link">
        Visit Live Website ↗
    </a>
`,
        tags: [
            'JavaScript',
            'Cloudflare Workers',
            'R2 Storage',
            'D1 Database',
            'QR Code'
        ],

        focus: [
            'Cross-device file sharing',
            'QR-based session management',
            'Cloud storage integration',
            'Transfer recovery'
        ]
    }

];
const $=(s)=>document.querySelector(s);
const grid=$('#projects'),dlg=$('#projectDialog');
function tags(items){return '<div class="tags">'+items.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
function visual(p) {
    return `
        <div class="project-visual">

            <img src="${p.image}"
                 alt="${p.title}"
                 class="project-thumbnail"
                 loading="lazy">

            ${p.status ? `
                <span class="project-status">
                    ${p.status}
                </span>
            ` : ''}

        </div>
    `;
}
// ========================================
// PROJECT GALLERY AND VIDEOS
// ========================================

function projectMedia(p) {

    return `

        ${p.gallery?.length ? `

            <h3>Project Gallery</h3>

            <div class="project-gallery">

                ${p.gallery.map(image => `
                    <img
                        src="${image}"
                        alt="${p.title}"
                        loading="lazy"
                    >
                `).join('')}

            </div>

        ` : ''}

        ${p.videos?.length ? `

            <h3>Project Demonstration</h3>

            <div class="project-videos">

                ${p.videos.map(video => `

                    <video controls preload="metadata" playsinline>

                        <source
                            src="${video}"
                            type="video/mp4"
                        >

                        Your browser does not support video playback.

                    </video>

                `).join('')}

            </div>

        ` : ''}

    `;
}
function render(filter = 'all') {

    grid.innerHTML = projects
        .filter(p =>
            filter === 'all' || p.category.includes(filter)
        )
        .map(p => `
            <article class="project-card">

                ${visual(p)}

                <div class="project-body">

                    <h3>${p.title}</h3>

                </div>

                <button
                    class="project-card-hit"
                    data-project="${p.id}"
                    aria-label="View ${p.title}">
                </button>

            </article>
        `)
        .join('');

    drawAll();
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(e=>{e.classList.toggle('active',e===b);e.setAttribute('aria-pressed',String(e===b))});render(b.dataset.filter)}));
let lastFocus;
grid.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(!b)return;const p=projects.find(v=>v.id===b.dataset.project);lastFocus=b;
    $('#dialogContent').innerHTML = `

    ${visual(p)}

    <div class="dialog-body">

        <p class="project-category">
            ${p.category.join(' / ')}
        </p>

        <h2 id="dialogTitle">
            ${p.title}
        </h2>

        <p>${p.details}</p>

        ${projectMedia(p)}

        <h3>Engineering Focus</h3>

        <ul>
            ${p.focus.map(item => `
                <li>${item}</li>
            `).join('')}
        </ul>

        <h3>Technology</h3>

        ${tags(p.tags)}

    </div>
`;L=visual(p)+'<div class="dialog-body"><p class="project-category">'+p.category.join(' / ')+'</p><h2 id="dialogTitle">'+p.title+'</h2><p>'+p.details+'</p><h3>Engineering focus</h3><ul>'+p.focus.map(v=>'<li>'+v+'</li>').join('')+'</ul><h3>Technology</h3>'+tags(p.tags)+'</div>';dlg.showModal();document.body.classList.add('modal-open');drawAll();dlg.querySelector('.close').focus()});
dlg.querySelector('.close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus()});
const menu=$('.menu-btn'),nav=$('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
$('#copyEmail').onclick=async()=>{try{await navigator.clipboard.writeText('dev995332@gmail.com');$('#copyStatus').textContent='Email copied.'}catch{$('#copyStatus').textContent='Copy manually: dev995332@gmail.com'}};
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-20% 0px -50% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));
function drawDiagram(canvas,id){const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const d=Math.min(window.devicePixelRatio||1,2);canvas.width=rect.width*d;canvas.height=rect.height*d;const c=canvas.getContext('2d');c.scale(d,d);const w=rect.width,h=rect.height;const grad=c.createRadialGradient(w*.53,h*.5,10,w*.53,h*.5,w*.67);grad.addColorStop(0,'#213035');grad.addColorStop(1,'#0d1418');c.fillStyle=grad;c.fillRect(0,0,w,h);c.strokeStyle='#33484b60';c.lineWidth=.5;for(let x=0;x<w;x+=20){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=20){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.save();c.translate(w/2,h/2);const scale=Math.min(w/390,h/215);c.scale(scale,scale);
const line=(pts,stroke='#91b6b7',width=1.5)=>{c.strokeStyle=stroke;c.lineWidth=width;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const circle=(x,y,r,stroke='#a2c6c3',fill='#18272b')=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke()};
const box=(x,y,ww,hh,fill='#263b40',stroke='#8eaeaf')=>{c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=1.3;c.fillRect(x,y,ww,hh);c.strokeRect(x,y,ww,hh)};
const poly=(p,fill='#293c40',stroke='#9dbec0')=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke()};
const amber='#e9b76b',dim='#567176';const joint=(x,y,r=10)=>{circle(x,y,r);circle(x,y,r*.45,amber,'#354343')};const limb=(x,y,xx,yy,width=13)=>{const a=Math.atan2(yy-y,xx-x),dx=Math.sin(a)*width,dy=Math.cos(a)*width;poly([[x+dx,y-dy],[xx+dx,yy-dy],[xx-dx,yy+dy],[x-dx,y+dy]],'#31474b');line([[x,y],[xx,yy]],dim,1);joint(x,y,width*.75);joint(xx,yy,width*.75)};
if(id==='marco'){poly([[-46,-44],[46,-44],[60,-8],[36,56],[-36,56],[-60,-8]],'#263b40');poly([[-32,-90],[32,-90],[40,-68],[25,-47],[-25,-47],[-40,-68]],'#24353a');box(-24,-76,48,13,'#101c20');circle(-12,-70,3,amber,amber);circle(12,-70,3,amber,amber);box(-12,-47,24,11);box(-23,-22,46,39,'#18272b');line([[-18,4],[-10,4],[-3,-9],[6,13],[13,4],[19,4]],amber,1.4);limb(-55,-20,-92,11,12);limb(-92,11,-84,54,11);limb(55,-20,92,11,12);limb(92,11,84,54,11);line([[-95,58],[-95,76],[-82,85],[-73,67]],'#9ab6b6');line([[95,58],[95,76],[82,85],[73,67]],'#9ab6b6');box(-26,55,52,18);line([[-69,82],[69,82]],dim);line([[0,-103],[0,-95]],amber)}
if(id==='hand'||id==='hero'){const s=id==='hero'?1.1:1;c.scale(s,s);poly([[-43,11],[-56,39],[-27,78],[32,78],[48,40],[42,6]],'#34494b');box(-26,78,53,22,'#20363c');const fingers=[[-39,10,-56,-18,-65,-42,-63,-64],[-17,5,-22,-30,-24,-59,-23,-88],[7,2,8,-38,10,-72,10,-101],[30,5,40,-30,46,-62,49,-84],[44,24,66,4,83,-15,89,-33]];fingers.forEach(f=>{limb(f[0],f[1],f[2],f[3],8);limb(f[2],f[3],f[4],f[5],7);limb(f[4],f[5],f[6],f[7],6);line([[0,67],[f[0],f[1]],[f[2],f[3]],[f[4],f[5]],[f[6],f[7]]],amber,.7)});circle(2,40,21,dim,'#182c30');circle(2,40,8,amber);line([[-39,57],[-21,64],[24,64],[43,45]],dim);if(id==='hero'){line([[-150,50],[-94,50],[-57,32]],amber,.75);line([[148,-55],[110,-55],[88,-30]],amber,.75);c.fillStyle='#b9d0d0';c.font='11px monospace';c.fillText('ACTUATION',-180,43);c.fillText('JOINTS',117,-61)}}
if(id==='vision'){box(-92,-56,184,112,'#101f24');box(-118,-72,236,144,'#263c41');box(-103,-58,206,116,'#132126');const pts=[[-43,5],[-35,-26],[-15,-40],[15,-40],[35,-26],[43,5],[32,32],[0,45],[-32,32],[-43,5]];line(pts,'#9fbebd');line([[-24,-12],[-14,-14],[-5,-12],[5,-12],[14,-14],[24,-12]],amber);line([[0,-8],[-6,12],[5,12]],amber);line([[-13,26],[0,29],[13,26]],amber);[[-48,-45],[48,-45],[48,50],[-48,50]].forEach(([x,y])=>{line([[x,y+Math.sign(-y)*12],[x,y],[x+Math.sign(-x)*13,y]],amber,2)});line([[0,-44],[0,49]],dim,.7);line([[-52,0],[52,0]],dim,.7);box(-20,72,40,8);box(-51,80,102,9);circle(-84,-41,3,amber,amber);line([[74,-34],[90,-34]],dim);line([[74,-24],[90,-24]],dim)}
if(id==='warp'){poly([[-116,43],[37,78],[116,42],[-35,9]],'#203136');poly([[-105,32],[34,64],[106,31],[-30,0]],'#34494d');for(let i=0;i<8;i++)line([[-84+i*16,29-i*3],[55+i*6,55-i*6]],dim,.8);poly([[-52,2],[25,19],[67,-1],[-10,-18]],'#b98b5a',amber);poly([[-52,2],[25,19],[25,36],[-52,20]],'#5f4835',amber);poly([[25,19],[67,-1],[67,17],[25,36]],'#745436',amber);for(let i=0;i<5;i++)line([[-52,i*3+5],[25,i*3+21]],amber,.6);line([[-100,20],[-100,-77],[83,-45],[83,22]],'#a4bfbe',3);line([[-100,-77],[-21,-94],[155,-61],[83,-45]],'#a4bfbe',2);box(-17,-62,29,35,'#263e43');poly([[-13,-27],[10,-27],[-2,-10]],amber,amber);line([[-2,-10],[-2,7]],amber,1)}
if(id==='line'){line([[-190,56],[-125,28],[-70,55],[-1,84],[64,57],[118,22],[195,42]],'#5c7879',20);c.save();c.rotate(-.18);poly([[-60,-58],[60,-58],[79,26],[45,63],[-45,63],[-79,26]],'#273e43');box(-81,-31,22,63,'#10191d');box(59,-31,22,63,'#10191d');for(let i=0;i<6;i++){line([[-80,-25+i*10],[-59,-25+i*10]],'#718b8c');line([[59,-25+i*10],[80,-25+i*10]],'#718b8c')}box(-42,-27,84,62,'#21494c');box(-21,-12,42,30,'#131e22');for(let i=0;i<6;i++){line([[-30,-10+i*5],[-21,-10+i*5]],amber);line([[21,-10+i*5],[30,-10+i*5]],amber)}box(-40,-63,80,12);for(let i=0;i<5;i++)circle(-26+i*13,-57,3,amber,amber);c.restore()}
if(id==='lifi'){box(-156,-32,90,75,'#24464a');box(66,-32,90,75,'#24464a');[-140,82].forEach(x=>{box(x,-19,55,22,'#13262a');for(let j=0;j<5;j++)line([[x+5+j*9,3],[x+5+j*9,11]],amber,.8);circle(x+13,26,4,amber,amber)});box(-68,-15,12,22,'#e9b76b',amber);box(55,-15,12,22,'#d7c394',amber);for(let i=0;i<3;i++)line([[-54,-10+i*7],[54,-18+i*14]],amber,.9);let wave=[];for(let x=-53;x<54;x++)wave.push([x,50+Math.sin(x*.22)*7]);line(wave,amber,1.6);line([[-142,-45],[-142,-66],[-75,-66]],dim);line([[142,-45],[142,-66],[75,-66]],dim);c.fillStyle='#aec4c3';c.font='12px monospace';c.fillText('TX',-125,-49);c.fillText('RX',106,-49)}
c.restore();c.strokeStyle='#657e8240';c.lineWidth=1;const m=12;[[m,m,1,1],[w-m,m,-1,1],[m,h-m,1,-1],[w-m,h-m,-1,-1]].forEach(([x,y,sx,sy])=>{c.beginPath();c.moveTo(x+sx*14,y);c.lineTo(x,y);c.lineTo(x,y+sy*14);c.stroke()})}
function drawAll(){document.querySelectorAll('canvas[data-diagram]').forEach(c=>drawDiagram(c,c.dataset.diagram));drawDiagram($('#heroCanvas'),'hero')}
render();let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawAll,70)})
dlg.addEventListener('close', () => {

    dlg.querySelectorAll('video').forEach(video => {
        video.pause();
    });

});
// ========================================
// INFINITE TECHNICAL EXPERTISE CAROUSEL
// ========================================

const expertiseTrack = document.querySelector('.expertise-track');

const expertiseGroup = expertiseTrack?.querySelector('.skill-grid');

if (
    expertiseTrack &&
    expertiseGroup &&
    !expertiseTrack.querySelector('[data-clone]')
) {

    const duplicateSkills = expertiseGroup.cloneNode(true);

    duplicateSkills.setAttribute('aria-hidden', 'true');

    duplicateSkills.setAttribute('data-clone', 'true');

    expertiseTrack.appendChild(duplicateSkills);

}
// ========================================
// ANIMATED PARALLAX STAR BACKGROUND
// ========================================

function initializeStars() {

    const background =
        document.querySelector('.star-background');

    if (!background) return;

    const width = window.innerWidth;

    const height = Math.max(
        2000,
        window.innerHeight
    );

    background.style.setProperty(
        '--star-distance',
        `${height}px`
    );


    // Generate random star positions

    function generateStars(count) {

        const shadows = [];

        for (let i = 0; i < count; i++) {

            const x = Math.floor(
                Math.random() * width
            );

            const y = Math.floor(
                Math.random() * height
            );

            shadows.push(`${x}px ${y}px #FFFFFF`);

        }

        return shadows.join(', ');

    }


    // Small stars

    background.style.setProperty(
        '--stars-small',
        generateStars(700)
    );


    // Medium stars

    background.style.setProperty(
        '--stars-medium',
        generateStars(200)
    );


    // Large stars

    background.style.setProperty(
        '--stars-big',
        generateStars(100)
    );

}


// Initialize background

initializeStars();


// Adjust background when screen size changes

window.addEventListener('resize', initializeStars);