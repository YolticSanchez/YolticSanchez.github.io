/* Yoltic Sánchez portfolio — bilingual UI, carousel and case-study modal */

/* [PLACEHOLDER: replace with the professional email address] */
const EMAIL = "yoltic24@icloud.com";

const copy = {
  es: {
    "nav.home":"Inicio","nav.profile":"Perfil","nav.experience":"Experiencia","nav.achievements":"Logros","nav.projects":"Proyectos","nav.education":"Educación","nav.skills":"Skills","nav.languages":"Idiomas","nav.contact":"Contacto","nav.cv":"Descargar CV",
    "profile.eyebrow":"— PERFIL","profile.title":"Perfil profesional.","profile.text":"Ingeniero Químico Metalúrgico Jr con experiencia funcionando como supervisión de producción y control de calidad. Toma de desiciones basada en mejora continua y analisis situacional dando como resultados incrementos en las producciones y calidad de productos. Formación en metalurgia fisica, caracterización de materiales e ingenieria de procesos, con conocimientos en Core Tools, GD&T, sistemas de gestión de calidad y análisis estadístico, con enfoque analítico y orientado a la resolución de problemas y la eficiencia en procesos de manufactura.","profile.f1":"Liderazgo","profile.d1":"Manejo de personal y control de operaciones","profile.f2":"Análisis analítico","profile.d2":"Soluciones, mejoras y resultados","profile.f3":"Aprendizaje continuo","profile.d3":"Autodidacta, formación y nuevas oportunidades",
    "achievements.eyebrow":"— LOGROS","achievements.title":"Logros con métricas.","achievements.subtitle":"Resultados obtenidos con mi trabajo","achievements.a1":"Supervisor","achievements.d1":"60 Personas a mi cargo\n2 Líneas de producción\n8 Áreas operativas.","achievements.a2":"Operativo","achievements.d2":"+50 Herramientas con dominio de uso\n(Manuales, Eléctricas y neumáticas,\nMedición y Prueba, Corte y Conformado).","achievements.a3":"Metodologías aplicadas","achievements.d3":"4 herramientas implementadas en mi\nsistema de trabajo (KPIs, Sistema Pull –\nPush, 5s, Kaizen).","achievements.a4":"Productividad","achievements.d4":"40% de incremento en producción\n\n80% de incremento en la productividad\nde tareas.","achievements.a5":"Químico","achievements.d5":"+15 formulas desarrolladas\n+20 sabores mejorados\n35% de reducción de costos.","achievements.a6":"Conocimientos en:","achievements.d6":"+20 áreas (Ingeniería, Química,\nMetalurgia, Mantenimiento,\nProgramación, Robótica,\nElectromecánica, Tratamientos térmicos,\nEstadística, Mejora continua, Etc).",
    "education.eyebrow":"— EDUCACIÓN","education.title":"Educación.","education.subtitle":"Formación académica y desarrollo profesional.","education.academicHeading":"Formación académica","education.academicSubtitle":"Donde estudié","education.degree":"Licenciatura en Ingeniería Química Metalúrgica","education.university":"Universidad Nacional Autónoma de México (UNAM) · Facultad de Química","education.detail":"Formación en metalurgia, ciencia de materiales, procesos industriales, química y caracterización de materiales.","education.coursesHeading":"Cursos","education.coursesSubtitle":"Capacitación técnica relevante para la industria","education.course1":"Core Tools","education.course1meta":"Lean Progress · DC3","education.course2":"Introducción a Lean Six Sigma","education.course2meta":"Tec de Monterrey · 482N4Z7Y9553","education.course3":"Definición y Medición","education.course3meta":"Tec de Monterrey · FX8T96FE1HLX","education.course4":"Analizar e incrementar — Parte 1","education.course4meta":"Tec de Monterrey · HQ7OW5ZZD0CT",
    "languages.eyebrow":"— IDIOMAS","languages.title":"Idiomas.","languages.subtitle":"Competencias lingüísticas para entornos profesionales y equipos multiculturales.","languages.spanish":"Español","languages.native":"Nativo","languages.english":"Inglés","languages.b2":"Intermedio alto · B2","languages.chinese":"Chino mandarín","languages.hsk":"Básico · HSK 1",
    "hero.role":"Yoltic Alberto Sánchez · Ingeniero Químico Metalúrgico","hero.title1":"Ingeniero JR –","hero.title2":"Calidad e Ingeniería de Procesos",
    "hero.description":"I.Q.M con experiencia en control de calidad, supervisión de producción, metrología y optimización de procesos. Enfocado en manufactura, análisis de materiales y mejora continua.",
    "hero.cta":"Escríbeme","hero.location":"México · Disponibilidad para reubicación","hero.specialty1":"Control de calidad y metrología","hero.specialty2":"Manufactura y mejora de procesos","hero.languages":"Español nativo · Inglés B2 · Chino HSK1",
    "hero.metric1":"Open to work","hero.metric1sub":"Abierto a nuevos retos profesionales","hero.badge1":"Ingeniería de Calidad","hero.badge2":"Eficiencia","hero.badge3":"Resolución de problemas","hero.cardtitle":"México","hero.cardsub":"Disponibilidad para reubicación",
    "projects.eyebrow":"— PROYECTOS","projects.title":"Proyectos personales","projects.subtitle":"Proyectos personales enfocados a las áreas de aplicación en ingeniería.",
    "stack.title":"Competencias técnicas.","stack.subtitle":"Herramientas y conocimientos para la calidad, el análisis de materiales y la mejora de procesos industriales.",
    "stack.qtitle":"Calidad y estándares","stack.qsub":"Metodologías y sistemas de calidad","stack.qev":"Formación y aplicación de herramientas de calidad",
    "stack.mtitle":"Metalurgia y laboratorio","stack.msub":"Caracterización de materiales","stack.mev":"Prácticas de laboratorio y caracterización",
    "stack.dtitle":"Datos y análisis estadístico","stack.dsub":"Desempeño y capacidad de procesos","stack.dev":"Análisis estadístico y toma de decisiones",
    "stack.ptitle":"Manufactura y procesos","stack.psub":"Operaciones y mejora continua","stack.pmetric":"Mejora","stack.pev":"Supervisión de producción y optimización",
    "stack.ctitle":"CAD y software de ingeniería","stack.csub":"Diseño y documentación técnica","stack.cev":"Interpretación de planos y tolerancias","stack.note":"*Incluye únicamente técnicas y equipos que puedas respaldar con experiencia o formación verificable.",
    "experience.title":"Experiencia profesional.","experience.subtitle":"Trayectoria profesional, formación académica y desarrollo técnico.","experience.eyebrow":"— EXPERIENCIA","experience.subtitle":"Trayectoria en producción, calidad, formulación y operación industrial.",
    "experience.jrg.panel":"OPERACIONES INDUSTRIALES","experience.role1type":"Producción · Operaciones","experience.role1":"Supervisor de Producción","experience.role1summary":"Supervisión de áreas operativas y coordinación de personal para asegurar la continuidad de las actividades de producción.",
    "experience.role1b1":"Supervisión de 8 áreas operativas y coordinación de un equipo de hasta 60 colaboradores.","experience.role1b2":"Contribución al incremento de 40 % en producción y 80 % en productividad mediante optimización operativa, coordinación de personal y seguimiento de indicadores.","experience.role1b3":"Coordinación de procesos de trituración, compactación, secado y deslacado de materiales.","experience.role1b4":"Supervisión y operación de grúas Terex, excavadoras Sennebogen, plataformas elevadoras, montacargas y equipos de soldadura y oxicorte.",
    "experience.ck.panel":"CALIDAD · MANUFACTURA","experience.role2type":"Calidad · Inocuidad","experience.role2":"Ingeniero de Calidad","experience.role2summary":"Supervisión de procesos productivos, control de calidad y seguimiento de condiciones de inocuidad.",
    "experience.role2b1":"Supervisión de procesos productivos y control de calidad de productos.","experience.role2b2":"Coordinación de 20 colaboradores distribuidos en 4 áreas.","experience.role2b3":"Implementación y seguimiento de Buenas Prácticas de Manufactura.","experience.role2b4":"Desarrollo y formulación de sabores y esencias conforme a requisitos de calidad e inocuidad.","experience.role2b5":"Seguimiento de parámetros de calidad y condiciones de inocuidad durante la producción.",
    "experience.dc.panel":"FORMULACIÓN · QUÍMICA","experience.role3type":"Química · Calidad","experience.role3":"Químico","experience.role3summary":"Desarrollo de formulaciones y control de calidad de materias primas y productos terminados.",
    "experience.role3b1":"Desarrollo y ajuste de formulaciones de productos.","experience.role3b2":"Control de calidad de materias primas y productos terminados.","experience.role3b3":"Seguimiento de parámetros de calidad durante el proceso productivo.","experience.role3b4":"Supervisión de condiciones de inocuidad y prevención de contaminación.",
    "experience.cr.panel":"PRODUCCIÓN · MAQUINARIA","experience.role4type":"Operación · Manufactura","experience.role4":"Operador de Máquina","experience.role4summary":"Operación de maquinaria industrial y preparación de materias primas para la fabricación de colchones.",
    "experience.role4b1":"Operación de maquinaria industrial para la fabricación de colchones.","experience.role4b2":"Manejo de cosedora industrial, compresor y engrapadora neumática.","experience.role4b3":"Preparación y manejo de materias primas.","experience.work":"Experiencia profesional","experience.education":"Formación y desarrollo",
    "experience.job1":"Calidad / Manufactura","experience.job1desc":"Agrega aquí responsabilidades, procesos, herramientas y resultados comprobables.","experience.job2":"Producción / Procesos","experience.job2desc":"Describe supervisión de producción, coordinación de personal y mejora operativa.",
    "experience.degree":"Ingeniería Química Metalúrgica","experience.degreedesc":"Formación en metalurgia, ciencia de materiales, procesos industriales y caracterización.","experience.continuous":"DESARROLLO CONTINUO","experience.training":"Capacitación técnica","experience.trainingdesc":"Incluye cursos y certificaciones indicando institución y fecha.",
    "contact.eyebrow":"— HABLEMOS","contact.title":"Hablemos.","contact.description":"Escríbeme por correo o por LinkedIn. También puedes descargar mi CV y mi carta de presentación en PDF.","contact.copy":"Copiar correo","contact.cv":"Descargar CV","contact.letter":"Carta de presentación",
    "footer":"Ingeniero Químico Metalúrgico · Calidad · Manufactura","modal.problem":"Problema y contexto","modal.method":"Metodología y herramientas","modal.action":"Desarrollo y aplicación","modal.impact":"Entregables principales",
    "toast.copied":"¡Correo copiado!","toast.error":"No se pudo copiar el correo. Copia la dirección manualmente."
  },
  en: {
    "nav.home":"Home","nav.profile":"Profile","nav.experience":"Experience","nav.achievements":"Achievements","nav.projects":"Projects","nav.education":"Education","nav.skills":"Skills","nav.languages":"Languages","nav.contact":"Contact","nav.cv":"Download CV",
    "profile.eyebrow":"— PROFILE","profile.title":"Professional profile.","profile.text":"Junior Chemical-Metallurgical Engineer with experience in production supervision and quality control. Makes decisions based on continuous improvement and situational analysis, achieving increases in production output and product quality. Background in physical metallurgy, materials characterization and process engineering, with knowledge of Core Tools, GD&T, quality management systems and statistical analysis. Analytical approach focused on problem-solving and manufacturing process efficiency.","profile.f1":"Leadership","profile.d1":"Personnel management and operations control","profile.f2":"Analytical thinking","profile.d2":"Solutions, improvements and results","profile.f3":"Continuous learning","profile.d3":"Self-directed learning, training and new opportunities",
    "achievements.eyebrow":"— ACHIEVEMENTS","achievements.title":"Achievements with metrics.","achievements.subtitle":"Results achieved through my work","achievements.a1":"Supervisor","achievements.d1":"60 people under my supervision\n2 production lines\n8 operational areas.","achievements.a2":"Operations","achievements.d2":"50+ tools proficiently used\n(manual, electric and pneumatic tools,\nmeasurement and testing, cutting and forming).","achievements.a3":"Applied methodologies","achievements.d3":"4 tools implemented in my work\nsystem (KPIs, Pull–Push system,\n5S, Kaizen).","achievements.a4":"Productivity","achievements.d4":"40% increase in production\n\n80% increase in task productivity.","achievements.a5":"Chemistry","achievements.d5":"15+ formulas developed\n20+ flavors improved\n35% cost reduction.","achievements.a6":"Knowledge in:","achievements.d6":"20+ areas (Engineering, Chemistry,\nMetallurgy, Maintenance, Programming,\nRobotics, Electromechanics, Heat\nTreatments, Statistics, Continuous\nImprovement, etc.).",
    "education.eyebrow":"— EDUCATION","education.title":"Education.","education.subtitle":"Academic background and professional development.","education.academicHeading":"Academic background","education.academicSubtitle":"Where I studied","education.degree":"Bachelor's Degree in Chemical-Metallurgical Engineering","education.university":"National Autonomous University of Mexico (UNAM) · School of Chemistry","education.detail":"Academic background in metallurgy, materials science, industrial processes, chemistry and materials characterization.","education.coursesHeading":"Courses","education.coursesSubtitle":"Technical training relevant to industry","education.course1":"Core Tools","education.course1meta":"Lean Progress · DC3","education.course2":"Introduction to Lean Six Sigma","education.course2meta":"Tecnológico de Monterrey · 482N4Z7Y9553","education.course3":"Define and Measure","education.course3meta":"Tecnológico de Monterrey · FX8T96FE1HLX","education.course4":"Analyze and Improve — Part 1","education.course4meta":"Tecnológico de Monterrey · HQ7OW5ZZD0CT",
    "languages.eyebrow":"— LANGUAGES","languages.title":"Languages.","languages.subtitle":"Language skills for professional environments and multicultural teams.","languages.spanish":"Spanish","languages.native":"Native","languages.english":"English","languages.b2":"Upper-intermediate · B2","languages.chinese":"Mandarin Chinese","languages.hsk":"Basic · HSK 1",
    "hero.role":"Yoltic Alberto Sánchez · Chemical-Metallurgical Engineer","hero.title1":"Junior Engineer –","hero.title2":"Quality & Process Engineering",
    "hero.description":"Chemical-Metallurgical Engineer with experience in quality control, production supervision, metrology and process optimization. Focused on manufacturing, materials analysis and continuous improvement.",
    "hero.cta":"Contact me","hero.location":"Mexico · Open to relocation","hero.specialty1":"Quality control & metrology","hero.specialty2":"Manufacturing & process improvement","hero.languages":"Spanish Native · English B2 · Chinese HSK1",
    "hero.metric1":"Open to work","hero.metric1sub":"Open to new professional challenges","hero.badge1":"Quality Engineering","hero.badge2":"Efficiency","hero.badge3":"Problem solving","hero.cardtitle":"Mexico","hero.cardsub":"Available for relocation",
    "projects.eyebrow":"— PROJECTS","projects.title":"Personal projects","projects.subtitle":"Selected projects and application areas in metallurgy, quality and manufacturing.",
    "stack.title":"Technical skills.","stack.subtitle":"Tools and knowledge for quality, materials analysis and industrial process improvement.",
    "stack.qtitle":"Quality and standards","stack.qsub":"Quality methodologies and systems","stack.qev":"Training and application of quality tools",
    "stack.mtitle":"Metallurgy & laboratory","stack.msub":"Materials characterization","stack.mev":"Laboratory practice and characterization",
    "stack.dtitle":"Data & statistical analysis","stack.dsub":"Process performance and capability","stack.dev":"Statistical analysis and decision-making",
    "stack.ptitle":"Manufacturing & processes","stack.psub":"Operations and continuous improvement","stack.pmetric":"Improvement","stack.pev":"Production supervision and optimization",
    "stack.ctitle":"CAD & engineering software","stack.csub":"Design and technical documentation","stack.cev":"Drawing interpretation and tolerances","stack.note":"*Include only techniques and equipment you can support with verifiable experience or training.",
    "experience.title":"Professional Experience.","experience.subtitle":"Professional background, academic foundation and technical development.","experience.eyebrow":"— EXPERIENCE","experience.subtitle":"Professional background in production, quality, formulation and industrial operations.",
    "experience.jrg.panel":"INDUSTRIAL OPERATIONS","experience.role1type":"Production · Operations","experience.role1":"Production Supervisor","experience.role1summary":"Supervised operational areas and coordinated personnel to ensure continuity of production activities.",
    "experience.role1b1":"Supervised 8 operational areas and coordinated a team of up to 60 employees.","experience.role1b2":"Contributed to a 40% increase in production and an 80% increase in productivity through operational optimization, team coordination and KPI monitoring.","experience.role1b3":"Coordinated material shredding, compaction, drying and delacquering processes.","experience.role1b4":"Supervised and operated Terex cranes, Sennebogen material handlers, aerial lifts, forklifts, and welding and oxy-fuel cutting equipment.",
    "experience.ck.panel":"QUALITY · MANUFACTURING","experience.role2type":"Quality · Food Safety","experience.role2":"Quality Engineer","experience.role2summary":"Supervised production processes, product quality control and food-safety conditions.",
    "experience.role2b1":"Supervised production processes and product quality control.","experience.role2b2":"Coordinated 20 employees across 4 areas.","experience.role2b3":"Implemented and monitored Good Manufacturing Practices (GMP).","experience.role2b4":"Developed and formulated flavors and essences in accordance with quality and safety requirements.","experience.role2b5":"Monitored quality parameters and food-safety conditions throughout production.",
    "experience.dc.panel":"FORMULATION · CHEMISTRY","experience.role3type":"Chemistry · Quality","experience.role3":"Chemist","experience.role3summary":"Developed product formulations and controlled the quality of raw materials and finished products.",
    "experience.role3b1":"Developed and adjusted product formulations.","experience.role3b2":"Performed quality control of raw materials and finished products.","experience.role3b3":"Monitored quality parameters throughout the production process.","experience.role3b4":"Supervised food-safety conditions and contamination prevention.",
    "experience.cr.panel":"PRODUCTION · MACHINERY","experience.role4type":"Operations · Manufacturing","experience.role4":"Machine Operator","experience.role4summary":"Operated industrial machinery and prepared raw materials for mattress manufacturing.",
    "experience.role4b1":"Operated industrial machinery for mattress manufacturing.","experience.role4b2":"Operated industrial sewing machines, compressors and pneumatic staplers.","experience.role4b3":"Prepared and handled raw materials.","experience.work":"Professional experience","experience.education":"Education & development",
    "experience.job1":"Quality / Manufacturing","experience.job1desc":"Add responsibilities, processes, tools and measurable results here.","experience.job2":"Production / Processes","experience.job2desc":"Describe production supervision, team coordination and operational improvement.",
    "experience.degree":"Chemical-Metallurgical Engineering","experience.degreedesc":"Academic background in metallurgy, materials science, industrial processes and characterization.","experience.continuous":"CONTINUOUS DEVELOPMENT","experience.training":"Technical training","experience.trainingdesc":"List courses and certifications with their institution and date.",
    "contact.eyebrow":"— LET\'S CONNECT","contact.title":"Let's talk.","contact.description":"Email me or connect with me on LinkedIn. You can also download my CV and cover letter in PDF.","contact.copy":"Copy email","contact.cv":"Download CV","contact.letter":"Cover letter",
    "footer":"Chemical-Metallurgical Engineer · Quality · Manufacturing","modal.problem":"Problem & context","modal.method":"Methodology & tools","modal.action":"Implementation","modal.impact":"Key deliverables",
    "toast.copied":"Email copied!","toast.error":"Unable to copy email. Please copy the address manually."
  }
};

const projects = [
  {
    category:{es:"FUSION 360",en:"FUSION 360"},
    title:{es:"Modelado de piezas automotrices",en:"Automotive Parts Modeling"},
    subtitle:{es:"Diseño CAD 3D de componentes y ensambles automotrices",en:"3D CAD design of automotive components and assemblies"},
    svg:"heat",
    problem:{es:"Desarrollar la geometría de componentes automotrices con dimensiones y relaciones definidas, cuidando su forma, ensamble y viabilidad de fabricación.",en:"Develop automotive component geometry with defined dimensions and relationships, considering form, assembly and manufacturability."},
    method:{es:"Modelado paramétrico en Fusion 360, construcción de croquis, operaciones de sólido, restricciones y revisión de dimensiones.",en:"Parametric modeling in Fusion 360, sketches, solid features, constraints and dimensional review."},
    action:{es:"Crear piezas 3D, ajustar geometrías y verificar la compatibilidad entre componentes dentro del ensamble.",en:"Create 3D parts, refine geometry and check component compatibility within the assembly."},
    impact:{es:"Modelos CAD editables, ensambles digitales y vistas técnicas que facilitan la revisión del diseño.",en:"Editable CAD models, digital assemblies and technical views to support design review."}
  },
  {
    category:{es:"PROCAST",en:"PROCAST"},
    title:{es:"Simulación de fundición",en:"Casting Simulation"},
    subtitle:{es:"Análisis térmico y de solidificación del proceso de fundición",en:"Thermal and solidification analysis of the casting process"},
    svg:"micro",
    problem:{es:"Anticipar posibles defectos durante el llenado y la solidificación, así como reconocer zonas con condiciones térmicas críticas en la pieza.",en:"Anticipate potential defects during filling and solidification, and identify regions with critical thermal conditions in the part."},
    method:{es:"Preparación de la geometría y condiciones de proceso; simulación del llenado, evolución de temperatura, fracción sólida y comportamiento de la solidificación en ProCAST.",en:"Prepare geometry and process conditions; simulate filling, temperature evolution, solid fraction and solidification behavior in ProCAST."},
    action:{es:"Interpretar los mapas de temperatura y solidificación para localizar zonas susceptibles a contracción, porosidad u otros defectos de fundición.",en:"Interpret temperature and solidification maps to locate areas susceptible to shrinkage, porosity or other casting defects."},
    impact:{es:"Resultados visuales de simulación, mapas térmicos y localización de zonas críticas para orientar ajustes de diseño o proceso.",en:"Simulation visualizations, thermal maps and critical-area identification to guide design or process adjustments."}
  },
  {
    category:{es:"ROBÓTICA INDUSTRIAL",en:"INDUSTRIAL ROBOTICS"},
    title:{es:"RobotStudio / HandlingTool",en:"RobotStudio / HandlingTool"},
    subtitle:{es:"Programación y simulación de movimientos de robot industrial",en:"Programming and simulation of industrial robot movements"},
    svg:"layers",
    problem:{es:"Planear una secuencia de manipulación de piezas que considere posiciones, alcance del robot y desplazamientos seguros dentro de una celda de trabajo.",en:"Plan a part-handling sequence that accounts for positions, robot reach and safe movements within a work cell."},
    method:{es:"Configuración de la celda virtual, definición de herramienta y puntos de trabajo, creación de trayectorias y programación mediante RobotStudio / HandlingTool.",en:"Configure the virtual cell, define the tool and work points, create paths and program movements using RobotStudio / HandlingTool."},
    action:{es:"Simular la secuencia de manipulación, revisar alcances e interferencias y ajustar trayectorias para mejorar la continuidad del ciclo.",en:"Simulate the handling sequence, review reach and interference, and adjust paths to improve cycle continuity."},
    impact:{es:"Celda virtual, trayectorias programadas y secuencia de movimientos revisable antes de una implementación física.",en:"Virtual cell, programmed paths and a movement sequence that can be reviewed before physical implementation."}
  },
  {
    category:{es:"MAKER",en:"MAKER"},
    title:{es:"Ciencia, ingeniería e inventos",en:"Science, Engineering & Inventions"},
    subtitle:{es:"Diseño, prototipado y fabricación aditiva",en:"Design, prototyping and additive manufacturing"},
    svg:"audit",
    problem:{es:"Convertir una idea o necesidad funcional en un objeto físico, definiendo su geometría y considerando las limitaciones del proceso de impresión 3D.",en:"Turn an idea or functional need into a physical object by defining its geometry and considering the constraints of 3D printing."},
    method:{es:"Diseño o adaptación del modelo 3D, preparación del archivo para impresión, selección de parámetros de fabricación y revisión del prototipo.",en:"Design or adapt the 3D model, prepare the print file, select manufacturing parameters and review the prototype."},
    action:{es:"Fabricar prototipos mediante impresión 3D, evaluar ajuste y funcionalidad, e iterar el diseño cuando sea necesario.",en:"Produce prototypes through 3D printing, evaluate fit and function, and iterate the design when needed."},
    impact:{es:"Prototipos físicos y modelos digitales que permiten comprobar dimensiones, ensamble y viabilidad de una solución.",en:"Physical prototypes and digital models to check dimensions, assembly and solution feasibility."}
  }
];

const drawings = {
  heat:`<svg viewBox="0 0 300 140" aria-hidden="true"><rect x="15" y="12" width="270" height="115" rx="12" fill="none" stroke="#64748b" stroke-opacity=".4"/><path d="M38 105V37H260V105H38Z" fill="none" stroke="#334155" stroke-width="2"/><path d="M58 85C75 85 75 53 92 53s17 32 34 32 17-32 34-32 17 32 34 32 17-32 34-32" fill="none" stroke="#2563eb" stroke-width="3"/><circle cx="92" cy="53" r="4" fill="#10b981"/><circle cx="160" cy="53" r="4" fill="#10b981"/><circle cx="228" cy="53" r="4" fill="#10b981"/></svg>`,
  chart:`<svg viewBox="0 0 300 140" aria-hidden="true"><path d="M25 15V115H280M25 40H280M25 65H280M25 90H280" fill="none" stroke="#64748b" stroke-opacity=".35" stroke-dasharray="3 5"/><path d="M35 75L70 61L105 82L140 49L175 57L210 31L245 43L270 22" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><circle cx="140" cy="49" r="4" fill="#10b981"/><circle cx="210" cy="31" r="4" fill="#10b981"/></svg>`,
  micro:`<svg viewBox="0 0 300 140" aria-hidden="true"><circle cx="150" cy="70" r="48" fill="#cbd5e1" fill-opacity=".2" stroke="#475569"/><path d="M105 50L125 42L143 55L165 36L188 52L195 75L176 91L150 100L127 83L107 77Z" fill="none" stroke="#2563eb" stroke-width="2"/><path d="M115 65L140 72L159 56L181 72M127 83L143 55L150 100M165 36L159 56L188 52" stroke="#10b981" stroke-width="1.5"/></svg>`,
  layers:`<svg viewBox="0 0 300 140" aria-hidden="true"><path d="M40 100L150 44L260 100L150 125Z" fill="#64748b" fill-opacity=".12" stroke="#475569"/><path d="M40 84L150 28L260 84L150 109Z" fill="#2563eb" fill-opacity=".16" stroke="#2563eb" stroke-width="2"/><path d="M40 68L150 12L260 68L150 93Z" fill="#10b981" fill-opacity=".2" stroke="#059669"/></svg>`,
  audit:`<svg viewBox="0 0 300 140" aria-hidden="true"><rect x="78" y="12" width="144" height="116" rx="9" fill="none" stroke="#475569" stroke-width="1.5"/><path d="M112 34H188M132 55H193M132 78H193M132 101H193M104 55L110 61L121 49M104 78L110 84L121 72M104 101L110 107L121 95" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round"/></svg>`
};

const track = document.getElementById("projectTrack");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
let selectedProject = 0;
let focusBeforeModal = null;

function renderProjects(){
  track.innerHTML = "";
  projects.forEach((p,i)=>{
    const card=document.createElement("article");
    card.className = "project-card" + (i === 0 ? " project-card--featured" : "") + (i === 1 ? " project-card--procast" : "") + (i === 2 ? " project-card--robotics" : "") + (i === 3 ? " project-card--maker" : ""); card.tabIndex=0; card.setAttribute("role","button");
    card.setAttribute("aria-label",`${p.category[language]}: ${p.title[language]}`);
    card.innerHTML=`<span class="project-category">${p.category[language]}</span><h3>${p.title[language]}</h3><div class="project-visual">${drawings[p.svg]}</div>`;
    card.addEventListener("click",()=>openModal(i));
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openModal(i)}});
    track.appendChild(card);
  });
  updateCarousel();
}

let language="es";
function setLanguage(lang){
  language=lang; document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const value=copy[lang][el.dataset.i18n]; if(value) el.textContent=value;
  });
  document.querySelectorAll(".lang-btn").forEach(btn=>{
    const active=btn.dataset.lang===lang; btn.classList.toggle("active",active); btn.setAttribute("aria-pressed",String(active));
  });
  renderProjects();
  if(modal.classList.contains("active")) fillModal(selectedProject);
}
document.querySelectorAll(".lang-btn").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));

function fillModal(index){
  const p=projects[index], t=copy[language];
  modalContent.innerHTML=`<span class="modal-category">${p.category[language]}</span><h2 id="modalTitle">${p.title[language]}</h2><p class="modal-subtitle">${p.subtitle[language]}</p><div class="case-grid"><div class="case-block"><h3>${t["modal.problem"]}</h3><p>${p.problem[language]}</p></div><div class="case-block"><h3>${t["modal.method"]}</h3><p>${p.method[language]}</p></div><div class="case-block"><h3>${t["modal.action"]}</h3><p>${p.action[language]}</p></div><div class="case-block case-impact"><h3>${t["modal.impact"]}</h3><p>${p.impact[language]}</p></div></div>`;
}
function openModal(index){selectedProject=index;focusBeforeModal=document.activeElement;fillModal(index);modal.classList.add("active");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.getElementById("closeModal").focus()}
function closeModal(){modal.classList.remove("active");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(focusBeforeModal)focusBeforeModal.focus()}
document.getElementById("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("active"))closeModal()});

const prev=document.getElementById("prevProject"),next=document.getElementById("nextProject"),counter=document.getElementById("carouselCounter");
function step(){const card=track.querySelector(".project-card");return card?card.getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap):0}
function updateCarousel(){const s=step();if(!s)return;const idx=Math.round(track.scrollLeft/s);counter.textContent=`${String(Math.min(idx+1,projects.length)).padStart(2,"0")} / ${String(projects.length).padStart(2,"0")}`;prev.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-2}
prev.addEventListener("click",()=>track.scrollBy({left:-step(),behavior:"smooth"}));
next.addEventListener("click",()=>track.scrollBy({left:step(),behavior:"smooth"}));
track.addEventListener("scroll",updateCarousel,{passive:true});window.addEventListener("resize",updateCarousel);

const menu=document.getElementById("menuToggle"),nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));

const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...document.querySelectorAll(".main-nav a")];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(a=>a.classList.toggle("active",a.hash===`#${entry.target.id}`))}),{rootMargin:"-25% 0px -65% 0px"});
sections.forEach(s=>observer.observe(s));

const emailLabel=document.getElementById("contactEmail");
if(emailLabel) emailLabel.textContent=EMAIL;

document.getElementById("year").textContent=new Date().getFullYear();
setLanguage("es");


/* ===== CV language dropdowns (header and contact section) ===== */
document.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
  const trigger = dropdown.querySelector(".dropdown-trigger");
  if (!trigger) return;

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !dropdown.classList.contains("is-open");

    document.querySelectorAll("[data-dropdown].is-open").forEach((openDropdown) => {
      openDropdown.classList.remove("is-open");
      openDropdown.querySelector(".dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });

    dropdown.classList.toggle("is-open", willOpen);
    trigger.setAttribute("aria-expanded", String(willOpen));
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-dropdown]")) {
    document.querySelectorAll("[data-dropdown].is-open").forEach((dropdown) => {
      dropdown.classList.remove("is-open");
      dropdown.querySelector(".dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll("[data-dropdown].is-open").forEach((dropdown) => {
      dropdown.classList.remove("is-open");
      dropdown.querySelector(".dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
  }
});


/* ===== Visor de certificados: Core Tools + Coursera ===== */
(() => {
  const triggers = document.querySelectorAll(".certificate-trigger[data-certificate]");
  const backdrop = document.getElementById("certificateModal");
  if (!triggers.length || !backdrop) return;

  const closeButton = backdrop.querySelector(".certificate-close");
  const dialog = backdrop.querySelector(".certificate-dialog");
  const frame = backdrop.querySelector("#certificateFrame");
  const title = backdrop.querySelector("#certificateTitle");
  let previousFocus = null;

  const openCertificate = (trigger) => {
    previousFocus = document.activeElement;
    const pdfPath = trigger.dataset.certificate;
    const certificateTitle = trigger.dataset.certificateTitle || "Certificado";
    if (!pdfPath || !frame) return;

    title.textContent = certificateTitle;
    frame.title = certificateTitle;
    frame.src = `${pdfPath}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("certificate-modal-open");
    window.setTimeout(() => closeButton?.focus(), 80);
  };

  const closeCertificate = () => {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("certificate-modal-open");
    // Unload the PDF after closing so it is not left active in the background.
    if (frame) frame.src = "about:blank";
    previousFocus?.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openCertificate(trigger));
  });

  closeButton?.addEventListener("click", closeCertificate);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeCertificate();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeCertificate();
    }
  });
  dialog?.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = [...dialog.querySelectorAll('a[href],button:not([disabled]),iframe')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
})();


/* ===== Scroll reveal: aparición progresiva y discreta ===== */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = [
    ".profile-section .section-heading",
    ".profile-section .profile-grid > *",
    ".experience-section .section-heading",
    ".experience-section .experience-grid > *",
    ".achievements-section .section-heading",
    ".achievements-section .achievement-grid > *",
    ".projects-section .section-heading",
    ".projects-section .project-track > *",
    ".projects-section .carousel-footer",
    ".education-section .section-heading",
    ".education-section .education-column",
    ".education-section .education-card",
    ".stack-section .section-heading",
    ".stack-section .stack-row",
    ".languages-section .section-heading",
    ".languages-section .language-grid > *",
    ".contact-section .contact-panel"
  ];

  const elements = [...new Set(
    revealTargets.flatMap(selector => [...document.querySelectorAll(selector)])
  )];

  if (!elements.length || reduceMotion || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("reveal-enabled");

  elements.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 85, 255)}ms`);
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px"
  });

  elements.forEach(element => revealObserver.observe(element));
})();
