"use strict";
const EVENT_CATALOG = {
  "d-robotics-2026": {
    brief: {
      zh: "48 小时“和真实世界碰一碰”线下硬件黑客松。要求以地瓜 RDK（X5 / S100 / S600）为核心端侧计算平台，结合深度相机、舵机、机器狗/机械臂等真实硬件，做出 15 秒路演一眼看懂、兼具工业设计与情绪价值的可运行实物。",
      en: "A 48-hour in-person hardware & robotics hackathon in Shanghai centered on D-Robotics RDK (X5/S100/S600) edge compute, depth cameras, servos, and real robots, emphasizing product definition, industrial design, and live physical demos."
    },
    images: [
      {
        src: "https://raw.githubusercontent.com/AlexDrives/hardware-hackathon-radar/main/assets/banner.svg",
        caption: { zh: "Hardware Hackathon Radar 官方视觉横幅", en: "Hardware Hackathon Radar official banner" }
      }
    ],
    projects: [
      {
        name: "2026 地瓜赛事深度调研与 RDK 架构铁律",
        tag: { zh: "官方调研", en: "Research Note" },
        desc: {
          zh: "详述评委审美（产品闭环 + 工业设计 + 端侧不可替代性）与 RDK X5/S100/S600 端云协同 FSM 推荐架构。",
          en: "Deep-dive on judging criteria, on-site hardware inventory, and deterministic FSM edge-cloud architecture for RDK."
        },
        url: "https://github.com/AlexDrives/hardware-hackathon-radar/blob/main/docs/d-robotics-2026.md"
      },
      {
        name: "Hardware Hackathon Works 往届作品库",
        tag: { zh: "开源合集", en: "Works Archive" },
        desc: {
          zh: "收录多届硬件黑客松的真实参赛项目、硬件方案与路演思路，适合快速校准选题。",
          en: "Public archive of past hardware hackathon projects, hardware stacks, and demo patterns."
        },
        url: "https://github.com/YixiaJack/hardware-hackathon-works"
      }
    ]
  },
  "makemit": {
    brief: {
      zh: "MIT 标志性春季硬件 Makeathon（2026 届与哈佛联合举办）。以“把数字智能变成物理体验”著称，极其看重真实痛点切入、端侧轻量感知 + 确定性 FSM 控制，以及 15 秒路演记忆点。",
      en: "MIT's flagship spring hardware makeathon (2026 partnered with Harvard). Celebrated for turning digital intelligence into memorable physical experiences with lightweight edge perception and deterministic mechanics."
    },
    images: [
      {
        src: "https://opengraph.githubassets.com/1/Vishvenugopal/Locky-MakeMIT",
        caption: { zh: "Locky — MakeMIT 2026 戒手机躲猫猫小车", en: "Locky — Phone-locking LiDAR rover (MakeMIT 2026)" }
      },
      {
        src: "https://opengraph.githubassets.com/1/preespp/MakeMIT_2026_Team7",
        caption: { zh: "A.L.I.C.E. MedDispenser — 10 态 FSM 智能分药终端", en: "A.L.I.C.E. MedDispenser — 10-state FSM pill dispenser" }
      }
    ],
    projects: [
      {
        name: "Locky (戒手机躲猫猫小车)",
        tag: { zh: "MakeMIT 2026", en: "MakeMIT 2026" },
        desc: {
          zh: "把手机锁进搭载 iPhone LiDAR 与树莓派的 Viam 小车，扫描房间后自动躲进视线死角。",
          en: "Locks your phone inside a Raspberry Pi + Viam rover with LiDAR that autonomously hides out of sight."
        },
        url: "https://github.com/Vishvenugopal/Locky-MakeMIT"
      },
      {
        name: "Scribblr (物理黑板粉笔抄写手)",
        tag: { zh: "MakeMIT 2026", en: "MakeMIT 2026" },
        desc: {
          zh: "采集讲课音频经 Gemini 提炼笔记后转为单笔画 G-code，驱动机械结构用真粉笔在黑板书写。",
          en: "Turns lecture audio into Gemini notes and single-stroke G-code to write on a real chalkboard with chalk."
        },
        url: "https://github.com/Yd025/Scribblr"
      },
      {
        name: "Bless You Polar Bear (喷嚏感知北极熊)",
        tag: { zh: "Sustainability 3rd", en: "Sustainability 3rd" },
        desc: {
          zh: "树莓派 + 方形 LCD 藏进玩偶，端侧实时检测喷嚏声并触发温暖动画与天气关怀建议。",
          en: "Plush polar bear with Raspberry Pi + LCD that detects sneezes locally and responds with warm animations."
        },
        url: "https://github.com/NaemBi-Bap-MAKE-MIT-2026-Team"
      },
      {
        name: "A.L.I.C.E. MedDispenser (智能分药终端)",
        tag: { zh: "工程架构典范", en: "Architecture Benchmark" },
        desc: {
          zh: "Jetson 本地 RealSense + InsightFace 鉴权，串口驱动 ESP32 电机，10 态有限状态机兜底。",
          en: "Jetson local RealSense + InsightFace auth over USB serial to ESP32 motors, governed by a 10-state FSM."
        },
        url: "https://github.com/preespp/MakeMIT_2026_Team7"
      }
    ]
  },
  "build18-cmu-2027": {
    brief: {
      zh: "卡内基梅隆大学 ECE 年度硬件黑客松，每支队伍获 $250–$300 元器件预算自由造物。其公开的 Garage 项目库沉淀了 193+ 个脑洞与工程并重的原型装置，是极佳的硬件灵感库。",
      en: "CMU ECE's annual hardware hackathon where teams receive a $250–$300 parts budget for open-theme builds. Its public Garage archive hosts 193+ inventive engineering prototypes."
    },
    images: [],
    projects: [
      {
        name: "Build18 Garage (193+ 公开硬件项目库)",
        tag: { zh: "官方作品库", en: "193+ Projects" },
        desc: {
          zh: "涵盖机械装置、嵌入式乐器、机器人与荒诞实用主义发明，附完整硬件清单与复盘。",
          en: "Official archive of 193+ student hardware builds with parts lists, schematics, and demo notes."
        },
        url: "https://www.build18.org/garage"
      },
      {
        name: "MakeMIT 与全球硬件黑客松拆解",
        tag: { zh: "工程铁律", en: "Benchmarks" },
        desc: {
          zh: "总结包括 Build18 在内的硬件黑客松 4 条工程铁律：端侧轻量感知 + FSM + 极简机械 + 情绪/物理张力。",
          en: "Synthesis of 4 engineering rules from Build18, MakeMIT, and MIT Reality Hack."
        },
        url: "https://github.com/AlexDrives/hardware-hackathon-radar/blob/main/docs/makemit-and-benchmarks.md"
      }
    ]
  },
  "mit-reality-hack-2026": {
    brief: {
      zh: "全球顶级的 XR、空间计算与穿戴硬件黑客松（MIT 举办，Meta / Qualcomm / DeepMind 等赞助）。擅长无障碍辅助、人类感官增强与情感记忆叙事类软硬结合作品。",
      en: "Premier global XR, spatial computing, and wearable hardware hackathon at MIT, known for assistive tech, sensory augmentation, and human-centered physical computing."
    },
    images: [],
    projects: [
      {
        name: "MIT Reality Hack 往届获奖与入围项目",
        tag: { zh: "空间计算/穿戴", en: "XR & Wearables" },
        desc: {
          zh: "官方站点收录了历届 XR 头显、触觉穿戴与无障碍辅助硬件作品。",
          en: "Official showcase of past XR headset, haptic wearable, and assistive hardware prototypes."
        },
        url: "https://www.realityhackatmit.com/"
      },
      {
        name: "Hardware Hackathon Benchmarks",
        tag: { zh: "案例拆解", en: "Analysis" },
        desc: {
          zh: "包含 MIT Reality Hack 在内的空间计算与情感叙事类硬件设计模式。",
          en: "Design patterns from MIT Reality Hack focusing on sensory augmentation and empathy."
        },
        url: "https://github.com/AlexDrives/hardware-hackathon-radar/blob/main/docs/makemit-and-benchmarks.md"
      }
    ]
  },
  "oshwhub-bk7258-2026": {
    brief: {
      zh: "立创开源硬件平台 × 博通集成（BEKEN）线上硬件挑战赛。基于 BK7258 模组与嘉立创 EDA 专业版完成原创原理图与 PCB 设计，即可申领模组、打样及 3D 打印券，适合快速打磨 AIoT 实体作品。",
      en: "Online AIoT hardware contest by OSHWHub & BEKEN. Build an original open-source hardware project with the BK7258 module and EasyEDA Pro to qualify for prototyping vouchers and cash prizes."
    },
    images: [],
    projects: [
      {
        name: "立创开源广场 · BK7258 参赛项目",
        tag: { zh: "AIoT / PCB", en: "AIoT / PCB" },
        desc: {
          zh: "查看官方活动页及已公开的开源原理图、PCB 与 3D 外壳参考设计。",
          en: "Browse published open-source schematics, PCBs, and 3D enclosures on OSHWHub."
        },
        url: "https://oshwhub.com/activities/bk7258"
      }
    ]
  },
  "oshwhub-seventh-2026": {
    brief: {
      zh: "立创开源平台七周年硬件创作赛（已结项），要求使用嘉立创 EDA 专业版并开源完整工程，沉淀了大量带有创意结构、桌搭与嵌入式交互的开源 PCB 作品。",
      en: "OSHWHub's 7th-anniversary open-hardware contest (ended). Produced a rich collection of open-source EasyEDA Pro PCBs, desk gadgets, and 3D-printed enclosures."
    },
    images: [],
    projects: [
      {
        name: "立创七周年开源硬件获奖作品展",
        tag: { zh: "开源硬件", en: "Open Hardware" },
        desc: {
          zh: "可直接复用原理图、BOM 与外壳模型的中文开源硬件项目合集。",
          en: "Open-source PCB and enclosure designs ready for study and remixing."
        },
        url: "https://oshwhub.com/activities/seventh"
      }
    ]
  },
  "hackster-emotion-in-motion": {
    brief: {
      zh: "Arduino 与 Renesas 联合主办的线上情感计算与人机交互硬件赛，指定使用 Arduino UNO R4 WiFi（含 12×8 LED 矩阵）。2027-01-10 前可申请免费开发板，中国大陆可正常参赛。",
      en: "Online affective computing & HMI hardware contest by Arduino & Renesas using the Arduino UNO R4 WiFi. Free-board requests close Jan 10, 2027; mainland China is eligible."
    },
    images: [],
    projects: [
      {
        name: "Emotion in Motion 官方参赛作品区",
        tag: { zh: "Arduino UNO R4", en: "Contest Projects" },
        desc: {
          zh: "查看 Hackster 平台上其他创客提交的硬件 BOM、接线图与交互代码。",
          en: "Explore public Hackster project pages with BOMs, wiring diagrams, and firmware."
        },
        url: "https://www.hackster.io/contests/emotion-in-motion/projects"
      }
    ]
  },
  "hackster-junk-drawer-2026": {
    brief: {
      zh: "Hackster 创意硬件比赛，不限品牌与平台，鼓励用“手边零件”做出可运行的实体游戏、灯光或声音装置。需提交含 BOM、步骤与图片的公开项目页，中国大陆可参与。",
      en: "Open-platform physical-computing contest on Hackster rewarding playful builds in Game & Fame, Light It Up, and Make Some Noise. Mainland China is not excluded."
    },
    images: [],
    projects: [
      {
        name: "Junk Drawer Competition 参赛作品墙",
        tag: { zh: "创意实体", en: "Maker Builds" },
        desc: {
          zh: "浏览全球创客用零散电子件改造的实体游戏机与互动装置。",
          en: "Browse public physical builds, BOMs, and build logs submitted to the contest."
        },
        url: "https://www.hackster.io/contests/junkdrawer26/projects"
      }
    ]
  },
  "sustain-the-system-2027": {
    brief: {
      zh: "Nordic Semiconductor 主办的边缘 AI 与可持续物联网挑战赛，需使用 nRF54LM20 DK 与蓝牙技术，聚焦预测性维护、基础设施监测、水资源与生态保护，中国大陆可参与。",
      en: "Nordic Semiconductor's edge-AI & IoT sustainability challenge using nRF54LM20 DK and Bluetooth for predictive maintenance, water, wildlife, and infrastructure."
    },
    images: [],
    projects: [
      {
        name: "Sustain the System 官方作品提交区",
        tag: { zh: "Edge AI / BLE", en: "Edge AI / BLE" },
        desc: {
          zh: "参考基于 Nordic 低功耗蓝牙与端侧推理的传感器节点方案。",
          en: "Public Hackster project entries featuring Nordic BLE and edge-AI sensor nodes."
        },
        url: "https://www.hackster.io/contests/sustain-the-system/projects"
      }
    ]
  },
  "robotics-first-exam-2027": {
    brief: {
      zh: "旧金山举办的硬核具身机器人实战赛，涵盖机械臂、人形、四足、无人机与多机协同赛道。亮点是支持远程团队提交代码并在主办方真机上运行验证，截止 2026-12-22。",
      en: "Hands-on robotics challenge in San Francisco spanning arms, humanoids, quadrupeds, drones, and multi-robot systems, with remote code execution on event robots."
    },
    images: [],
    projects: [
      {
        name: "Robotics' First Exam 赛道与真机说明",
        tag: { zh: "具身真机", en: "Real Robots" },
        desc: {
          zh: "查看各机器人赛道的硬件分配、远程提交接口与申请入口。",
          en: "Official track specifications, allocated robot hardware, and remote submission details."
        },
        url: "https://roboticsfirstexam.com/"
      }
    ]
  },
  "robosg-embodied-ai-2027": {
    brief: {
      zh: "新加坡国家机器人计划主办的制造业具身 AI 挑战赛（总奖金 SGD 88,000）。先通过线上仿真（12-30 截止）选拔，入围团队将获主办方提供的 Galbot 机器人真机赴新加坡参加线下决赛。",
      en: "Singapore's Embodied AI Challenge for Manufacturing (SGD 88,000 prize pool). Starts with online simulation (due Dec 30), advancing finalists to onsite Galbot hardware finals."
    },
    images: [],
    projects: [
      {
        name: "RoboSG! 2027 仿真环境与任务指南",
        tag: { zh: "Sim-to-Real", en: "Sim-to-Real" },
        desc: {
          zh: "官方提供的仿真平台文档、Galbot 操作任务定义与海外决赛差旅规则。",
          en: "Official simulation setup, Galbot manipulation benchmarks, and finalist guidelines."
        },
        url: "https://nrp.gov.sg/SGEAIchallenge/"
      }
    ]
  },
  "tindie-ai-hardware-2026": {
    brief: {
      zh: "Tindie 面向全球创客的 AI 硬件创意挑战赛（不限硬件品牌，2027-01-31 截止），要求提交可工作的实体 AI 原型与完整公开报告，另有 PCBWay 打样券支持。",
      en: "Worldwide asynchronous AI hardware challenge by Tindie (due Jan 31, 2027). Open to any hardware brand; requires a working physical AI prototype and public build report."
    },
    images: [],
    projects: [
      {
        name: "Tindie AI Hardware 挑战赛专栏",
        tag: { zh: "Physical AI", en: "Physical AI" },
        desc: {
          zh: "查看参赛规则、原型提交范例以及开源硬件商业化路径。",
          en: "Official campaign page with prototype requirements and community hardware showcases."
        },
        url: "https://www.tindie.com/campaigns/ai-hardware-2026/"
      }
    ]
  },
  "treehacks-2027": {
    brief: {
      zh: "斯坦福大学旗舰级 36 小时全球大学生黑客松，设有专门的 AI Edge 硬件/边缘计算赛道，面向全球本科生与研究生开放申请（含地区差旅支持）。",
      en: "Stanford's flagship 36-hour global collegiate hackathon featuring a dedicated AI Edge track, welcoming undergraduate and graduate applicants worldwide."
    },
    images: [],
    projects: [
      {
        name: "TreeHacks 官网与往届赛道参考",
        tag: { zh: "AI Edge", en: "AI Edge" },
        desc: {
          zh: "了解 Stanford TreeHacks 往届硬件/边缘智能获奖方向与申请节奏。",
          en: "Official TreeHacks portal with track themes, eligibility, and past hackathon highlights."
        },
        url: "https://treehacks.com/"
      }
    ]
  },
  "hackaday-supercon-prize": {
    brief: {
      zh: "全球开源硬件界“奥斯卡”级盛会与奖项体系，聚焦定制 PCB、会议胸牌黑客改造（Badge Hacking）、辅助科技与绿色硬件，是校准开源可复现性的最高标杆。",
      en: "Global open-source hardware benchmark spanning custom PCBs, conference badge hacking, assistive tech, and green hardware."
    },
    images: [],
    projects: [
      {
        name: "Hackaday Supercon & Prize 项目档案",
        tag: { zh: "开源标杆", en: "Open Benchmark" },
        desc: {
          zh: "大量具备完整原理图、固件与结构图纸的全球顶级开源硬件项目。",
          en: "Archive of world-class open hardware builds with full schematics and documentation."
        },
        url: "https://hackaday.io/superconference/"
      }
    ]
  }
};


const DATA_URL = 'https://raw.githubusercontent.com/AlexDrives/hardware-hackathon-radar/main/data/hackathons.json';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const esc = x => String(x ?? '').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const url = x => /^https:\/\//.test(x) ? esc(x) : '#';
const paths = {
  save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  github:'M9 22v-4c-4 1-4-2-6-2m12 6v-3.5c0-1-.2-1.6-.7-2.1 3.4-.4 6.7-1.7 6.7-7a5.5 5.5 0 0 0-1.5-3.8c.2-.6.7-2.4-.2-4-1 0-2.5.5-4 1.6a14 14 0 0 0-6.6 0c-1.5-1.1-3-1.6-4-1.6-.9 1.6-.4 3.4-.2 4A5.5 5.5 0 0 0 3 9.4c0 5.3 3.3 6.6 6.7 7-.5.5-.7 1.1-.7 2.1',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
  list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M9 15l3 3 3-3m-3 3v-6',
  plane:'M21 3q-2-2-5 2l-4 4-9-2-1 2 8 4-4 5-3-1-1 1 4 4 1-1-1-3m0 0 5-4 4 8 2-1-2-9 4-4q4-3 2-5Z',
  refresh:'M3 5v6h6M21 19v-6h-6M3 11a9 9 0 0 1 17-3M4 16a9 9 0 0 0 17-3',
  pin:'M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  next:'m9 5 7 7-7 7', down:'m6 9 6 6 6-6',out:'M5 19 19 5M6 5h13v13',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  hot:'m12 2 3 6.5 7 .8-5.3 5 1.5 7-6.2-3.5-6.2 3.5 1.5-7-5.3-5 7-.8z',
  check:'m4 12 5 5L20 6',close:'M5 5l14 14M19 5 5 19', web:'M3 4h18v13H3zM8 21h8m-4-4v4',
  sort:'M7 3v17M3 7l4-4 4 4m6 14V4m-4 13 4 4 4-4'
};
const icon = k => '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch{toast(t('浏览器未开启本地存储|Browser storage disabled'))}}
let lang=get('radar-language')==='en'?'en':'zh';
const t=s=>String(s).split('|')[lang==='zh'?0:1]||s;
const label=(o,k)=>t(o[k]||k);
let view=get('radar-view')==='cards'?'cards':'list',tab='live',pick='',events=[],shown=[],current=null;
const saved=new Set((get('radar-stars')||'').split(',').filter(Boolean));
const applied=new Set((get('radar-applied')||'').split(',').filter(Boolean));
const statuses={open:'开放中|Open',unverified:'待核实|Verify',interest_only:'意向登记|Interest',opening_soon:'即将开放|Soon',closed:'已截止|Closed',ended:'已结束|Ended'};
const formats={'in-person':'线下|In person',online:'线上|Online',hybrid:'混合|Hybrid'};
const regions={China:'中国|China',Asia:'亚洲其他地区|Rest of Asia','North America':'北美|North America',Europe:'欧洲|Europe',Oceania:'大洋洲|Oceania',Global:'全球|Global'};
const travel={capped:'限额报销|Capped',grant:'可申请资助|Grant',none:'差旅自理|Self-funded',hospitality:'提供餐食|Meals',award:'仅领奖差旅|Awards only',online:'无需出行|Remote',unknown:'待确认|Unconfirmed'};
const types={board:'申请板卡|Board request',priority:'优先轮|Priority',submission:'交作品|Submit',application:'报名|Apply'};
const titles={live:'近期赛事|Upcoming events',past:'往届与截止|Past & closed',saved:'我的收藏|Saved events',all:'全部赛事|All events',watch:'持续关注|Watchlist'};
const picks={open:'开放中|Open',featured:'重点推荐|Featured',funded:'差旅支持|Travel support',week:'7 天内截止|Due in 7 days',robot:'机器人|Robotics',xr:'XR / AR',applied:'已报名|Applied'};
const filters={travel:['差旅政策|Travel',travel],area:['全部地区|Region',regions],format:['参赛形式|Format',formats],status:['报名状态|Status',statuses],sort:['排序|Sort',{recommend:'推荐排序|Recommended',deadline:'截止优先|Deadline',date:'比赛日期|Event date',name:'名称|Name'}]};
let opts={sort:'recommend'};
const funded=e=>['capped','grant'].includes(e.travel.status);
const day=86400000;
const time=at=>Date.parse(at.length===10?at+'T23:59:59+08:00':at);
const next=e=>e.deadlines.find(v=>time(v.at)>=Date.now());
const name=e=>lang==='en'?e.name_en||e.display_name||e.name:e.display_name||e.name;
const loc=e=>lang==='zh'?e.location_zh||e.location:e.format==='online'?'Online':e.location;
const brief=e=>e.brief?.[lang]||e.hardware_or_stack;
const archived=e=>['closed','ended'].includes(state(e));
function state(e){
  if(e.registration_status==='ended')return 'ended';
  if(e.start_date && Date.now()>time(e.start_date) && !e.watch)return 'closed';
  const cut=e.deadlines.find(x=>x.type==='application')||e.deadlines.at(-1);
  return cut && time(cut.at)<Date.now()?'closed':e.registration_status;
}
function dayText(at){
 const d=new Date(at+'T00:00Z');
 return lang==='zh'? (d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日':d.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'});
}
function when(e){
 const ds=e.event_dates.match(/\d{4}-\d\d-\d\d/g);
 if(e.id==='robosoft-2027')return dayText(e.start_date)+' '+t('签到|check-in');
 if(e.id==='robosg-embodied-ai-2027')return dayText(e.start_date)+' '+t('决赛|final');
 if(e.id==='awe-2027')return t('5–6 月暂定|May–Jun TBC');
 if(e.id==='lahacks-2027')return t('4 月中旬|Mid-April');
 if(e.id==='yai-singapore-2027')return dayText(e.start_date)+' '+t('决赛周末|finals');
 if(!ds)return t('待公布|TBA');
 if(e.format==='online'&&ds.length===1 && !e.start_date)return t('线上征集|Online call');
 return dayText(ds[0])+(ds[1]?' – '+dayText(ds[1]):'');
}
function milestone(e){
 const d=next(e);
 if(archived(e))return '<span class="muted">'+label(statuses,state(e))+'</span>';
 if(!d)return '<span class="muted">'+(e.watch?t('待公布|TBA'):/rolling/i.test(e.registration_window)?t('滚动审核|Rolling'):t('查看官网|Check site'))+'</span>';
 const diff=time(d.at)-Date.now();
 const hours=Math.ceil(diff/3600000);
 let tag=diff<=7*day?(hours<=24&&d.at.length>10?hours+t(' 小时内|h left'):Math.ceil(hours/24)+t(' 天内|d left')):label(types,d.type);
 return '<b class="'+(diff<=7*day?'soon':'')+'">'+dayText(d.at.slice(0,10))+'</b><small>'+label(types,d.type)+(diff<=7*day?' · '+tag:d.at.length>10?' · '+d.at.slice(11,16):'')+'</small>';
}
function toast(msg){const n=$('#notice');n.textContent=msg;n.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>n.hidden=true,2400)}
function controls(){
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 all('[data-t]').forEach(a=>a.textContent=t(a.dataset.t));
 $('h1').innerHTML=lang==='zh'?'全球硬件<span>黑客松雷达</span>':'Hardware <span>Radar</span>';
 const q=$('#q');q.placeholder=t('搜索赛事、城市、技术栈…|Search events, cities, technologies…');q.setAttribute('aria-label',q.placeholder);
 $('#selects').innerHTML=Object.entries(filters).map(([key,[title,obj]])=>'<label class="sel">'+(key==='sort'?icon('sort'):'')+'<select id="'+key+'" aria-label="'+t(title)+'">'+(key==='sort'?'':'<option value="">'+t(title)+'</option>')+Object.keys(obj).map(k=>'<option value="'+k+'">'+label(obj,k)+'</option>').join('')+'</select>'+icon('down')+'</label>').join('');
 all('select').forEach(s=>{s.value=opts[s.id]||'';s.onchange=()=>{opts[s.id]=s.value; if(s.id==='status'&&s.value){if(tab==='live'&&['closed','ended'].includes(s.value))tab='past';else if(tab==='past'&&!['closed','ended'].includes(s.value))tab='live';if(pick==='open')pick=''} if(s.id==='travel'&&pick==='funded')pick=''; render()}});
 all('[data-view]').forEach((a,i)=>{a.title=i?t('卡片视图|Cards'):t('列表视图|List');a.setAttribute('aria-label',a.title)});
 $('#pins').innerHTML=[[115,93,'Stanford',-36,17],[218,83,'MIT',-23,-38],[387,63,'Berlin',13,-16],[602,106,'Shanghai',14,-26],[568,166,'Singapore',-102,-7],[666,223,'',0,0]].map(([x,y,l,dx,dy])=>'<g transform="translate('+x+' '+y+')"><circle r="14" fill="#2164ff" fill-opacity=".14"/><circle r="7" fill="#235bf8" stroke="white" stroke-width="2.6"/>'+(l?'<g transform="translate('+dx+' '+dy+')"><rect width="'+(l.length*8+22)+'" height="25" rx="6" fill="#fff" stroke="#c9dafe"/><text y="17" x="11" fill="#23478a" font-size="14" font-weight="650">'+l+'</text></g>':'')+'</g>').join('');
}

const marks={mit:['MIT','#a31f34'],tree:['T','#08754b'],hackillinois:['I','#ea5722'],boiler:['P','#382f20'],makeuoft:['M','#153f8a'],hacklab:['HL','#252547'],robosg:['SG','#d23539'],tindie:['Ti','#1688aa'],yai:['Y','#5935df'],utra:['U','#1442a5'],hackster:['H','#1167cf'],robosoft:['RS','#077b81'],dragon:['D','#0b497f'],mlh:['MLH','#244290'],oshw:['LC','#226dec'],eda:['LC','#226dec'],desktop:['LC','#226dec'],pcb:['LC','#226dec']};
function mark(e){
 let [abbr,c]=Object.entries(marks).find(([k])=>e.id.startsWith(k)||k==='mit'&&e.name.includes('MIT CSAIL'))?.[1]||[name(e).slice(0,2).toUpperCase(),'#4157ad'];
 return '<span class="mark" aria-hidden="true" style="--c:'+c+'">'+esc(abbr)+'</span>';
}
function badge(e){return '<span class="badge '+esc(state(e))+'">'+label(statuses,state(e))+'</span>'}
function flight(e){
 const k=e.travel.status;
 return '<span class="travel '+esc(k)+'">'+icon(k==='online'?'web':'plane')+label(travel,k)+'</span>'
}
function bookmark(e){
 return '<button class="star" data-star="'+esc(e.id)+'" aria-label="'+t('收藏|Save')+' '+esc(name(e))+'" aria-pressed="'+saved.has(e.id)+'">'+icon('save')+'</button>';
}
function row(e){
 return '<article class="row" data-id="'+esc(e.id)+'"><div class="item">'+mark(e)+'<div><button class="name" data-detail="'+esc(e.id)+'">'+esc(name(e))+'</button>'+(applied.has(e.id)?'<span class="checked">'+icon('check')+t('已报名|Applied')+'</span>':'')+'<p>'+esc(brief(e))+'</p></div></div>'+
 '<div class="place">'+esc(loc(e))+'<small>'+label(formats,e.format)+' · '+esc(when(e))+'</small></div>'+
 '<div class="due">'+milestone(e)+'</div><div class="cost">'+flight(e)+'</div><div class="state">'+badge(e)+'</div><div class="actions">'+bookmark(e)+icon('next')+'</div></article>';
}
function rank(e){
 if(archived(e))return 6;
 if(e.watch)return 5;
 if(state(e)==='unverified')return 4;
 if(next(e)&&time(next(e).at)<Date.now()+7*day&&e.featured)return 0;
 return e.featured?(funded(e)?1:2):3;
}
const deadline=e=>time(next(e)?.at||'2099-12-31');
function compare(a,b){
 if(opts.sort==='name')return name(a).localeCompare(name(b),lang);
 if(opts.sort==='date')return (a.start_date||'9999').localeCompare(b.start_date||'9999');
 if(opts.sort==='deadline')return deadline(a)-deadline(b);
 return rank(a)-rank(b)||deadline(a)-deadline(b)||(a.start_date||'9999').localeCompare(b.start_date||'9999');
}
function render(){
 if(!events.length)return;
 const live=events.filter(e=>!archived(e)&&!e.watch);
 $('#opens').textContent=live.filter(e=>state(e)==='open').length;
 $('#total').textContent=events.length;
 $('#funded').textContent=live.filter(funded).length;
 $('#saved').textContent=events.filter(e=>saved.has(e.id)).length;
 $('#title').textContent=label(titles,tab);
 all('nav button').forEach(b=>b.classList.toggle('selected',b.dataset.tab===tab||b.dataset.tab==='live'&&['all','watch'].includes(tab)));
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 all('select').forEach(s=>{s.value=opts[s.id]||'';s.parentElement.classList.toggle('on',!!s.value&&s.value!=='recommend')});
 const dirty=pick||$('#q').value||Object.values(opts).some(x=>x&&x!=='recommend');
 const base=events.filter(e=>({live:live.includes(e),all:true,saved:saved.has(e.id),watch:e.watch,past:archived(e)})[tab]);
 const matches={open:e=>state(e)==='open',featured:e=>e.featured,funded,week:e=>next(e)&&!archived(e)&&deadline(e)-Date.now()<=7*day,robot:e=>e.category.includes('robotics'),xr:e=>e.category.includes('xr'),applied:e=>applied.has(e.id)};
 const keys=Object.keys(picks).filter(k=>tab!=='past'||['robot','xr','applied'].includes(k));
 $('#quick').innerHTML='<button data-pick="" aria-pressed="'+(!pick)+'">'+t('不限|Any')+'</button>'+keys.map(k=>'<button data-pick="'+k+'" aria-pressed="'+(pick===k)+'">'+({featured:icon('hot'),funded:icon('plane'),week:icon('clock')}[k]||'')+label(picks,k)+'</button>').join('')+
 (tab==='live'||tab==='watch'?'<button data-tab="'+(tab==='live'?'watch':'live')+'" aria-pressed="'+(tab==='watch')+'">'+(tab==='live'?t('持续关注|Watchlist'):t('返回近期|Upcoming'))+'</button>':'')+(dirty?'<button data-reset>'+t('重置|Reset')+'</button>':'');
 const q=$('#q').value.trim().toLowerCase().split(/\s+/);
 shown=base.filter(e=> (!pick||matches[pick](e))&&(!opts.status||state(e)===opts.status)&&(!opts.format||opts.format===e.format)&&(!opts.area||opts.area===(e.area||e.region))&&(!opts.travel||opts.travel===e.travel.status)&&q.every(s=>[e.name,e.id,e.display_name,e.name_en,e.location,e.location_zh,e.hardware_or_stack,e.brief?.zh,e.brief?.en,e.category.join(' '),e.area||e.region].join(' ').toLowerCase().includes(s))).sort(compare);
 const hint=$('#hint');hint.textContent=tab==='saved'?t('收藏与报名标记仅保存在此浏览器。|Saved events and application markers stay in this browser.'):pick==='funded'?t('包含限额报销和有条件的资助机会，部分仅面向入围团队。点开赛事核对条件。|Includes capped travel and grants. Open an event for terms.'):'';
 hint.hidden=!hint.textContent;
 $('#count').textContent=shown.length;
 const board=$('#board');board.className=view;
 board.innerHTML=shown.length?'<div class="thead"><span>'+t('赛事 / 简介|Event / overview')+'</span><span>'+t('地点 / 日期|Location / dates')+'</span><span>'+t('最近截止|Next deadline')+'</span><span>'+t('差旅政策|Travel')+'</span><span>'+t('报名状态|Status')+'</span></div>'+shown.map(row).join(''):'<div class="empty">'+(tab==='saved'&&!saved.size?t('还没有收藏，点赛事旁的书签即可保存。|Use the bookmark beside an event to save it.'):t('没有匹配的赛事。|No matching events.'))+' <button data-tab="live">'+t('查看近期赛事|Explore events')+'</button></div>';
 $('#calendar').disabled=!shown.some(e=>!archived(e)&&next(e));
 $('#calendar').title=t('导出当前筛选下未过期的截止日|Export upcoming deadlines for the filtered list');
}
function anchor(href,text,cls=''){
 return '<a target="_blank" rel="noopener noreferrer" class="'+cls+'" href="'+url(href)+'">'+esc(text)+icon('out')+'</a>'
}
function details(e){
 current=e;
 const dialog=$('#detail'), g=e.travel, archive=EVENT_CATALOG[e.id]||{};
 const policy=g[lang]||(g.status==='online'?t('在线参与，无需差旅。|Participate online. No travel needed.'):t('暂无明确的交通资助信息，请向主办方确认。|No verified travel policy. Confirm with the organizer.'));
 const dates=e.deadlines.map(x=>label(types,x.type)+'　'+esc(x.at.slice(0,16).replace('T',' '))+(x.at.length>10?' UTC+8':t('（当地日期）| (local date)'))).join('<br>');
 const field=(k,v)=>'<dt>'+t(k)+'</dt><dd>'+v+'</dd>';
 dialog.innerHTML='<div class="modalbar">'+badge(e)+bookmark(e)+'<button data-close aria-label="'+t('关闭|Close')+'">'+icon('close')+'</button></div>'+
 '<h2 id="detail-title">'+esc(name(e))+'</h2><p>'+esc(brief(e))+'</p>'+
 '<section class="policy">'+flight(e)+'<p>'+esc(policy)+'</p>'+(g.source?anchor(g.source,t('核对差旅政策|Check policy')):'')+'</section>'+
 '<dl>'+field('地点|Location',esc(loc(e))+' · '+label(formats,e.format))+field('时间|Dates',esc(e.event_dates))+field('截止|Deadline',dates||esc(e.registration_window))+field('资格|Eligibility',esc(e.eligibility))+field('奖金|Prizes',esc(e.prize_pool))+field('提示|Notes',esc(e.notes))+field('最近核验|Verified',esc(e.last_verified))+'</dl>'+
 '<div class="links">'+anchor(e.url,t('官方网站|Official site'))+(e.rules_url?anchor(e.rules_url,t('赛制与要求|Rules & format')):'')+'</div>'+
 (archive.images||[]).map(i=>'<button class="preview" data-preview><img src="'+url(i.src)+'" alt="'+esc(i.caption?.[lang]||name(e))+'" loading="lazy"></button>').join('')+
 (archive.projects?.length?'<h3>'+t('项目与参考|Projects & references')+'</h3>'+archive.projects.map(x=>'<section class="reference">'+anchor(x.url,x.name)+'<p>'+esc(x.desc?.[lang])+'</p></section>').join(''):'')+
 '<div class="modalfoot"><button id="track" aria-pressed="'+applied.has(e.id)+'">'+icon('check')+(applied.has(e.id)?t('已报名|Applied'):t('标为已报名|Mark applied'))+'</button>'+
 anchor(!archived(e)&&e.apply_url&&!(e.apply_type==='board'&&next(e)?.type!=='board')?e.apply_url:e.url,archived(e)||e.watch?t('查看活动|View event'):e.apply_type==='board'&&next(e)?.type==='board'?t('申请板卡|Request board'):state(e)==='interest_only'?t('登记意向|Interest form'):t('查看报名|View entry'),'primary')+'</div>';
 all('#detail img').forEach(i=>i.onerror=()=>i.parentElement.hidden=true);
 if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
}


function reset(){pick='';opts={sort:'recommend'};$('#q').value=''}
function toggle(setOfIds,k,id){
 if(setOfIds.has(id))setOfIds.delete(id);else setOfIds.add(id);
 set(k,[...setOfIds].join(','));
}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('button,article,dialog');
 if(!a)return;
 const d=a.dataset;
 if(a.matches('dialog')){
   const r=a.getBoundingClientRect();
   if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)a.close();
   return;
 }
 if('close' in d)return a.closest('dialog').close();
 if('preview' in d){
   const i=a.querySelector('img');$('#zoom img').src=i.src;$('#zoom img').alt=i.alt;
   return $('#zoom').showModal();
 }
 if(d.star){
   toggle(saved,'radar-stars',d.star);
   a.setAttribute('aria-pressed',saved.has(d.star));
   render();
   if(!$('#detail').open)all('#board .star').find(b=>b.dataset.star===d.star)?.focus({preventScroll:true});
   return;
 }
 if(a.id==='track'){
   toggle(applied,'radar-applied',current.id);
   details(current);render();$('#track').focus({preventScroll:true});return;
 }
 if(d.detail||d.id)return details(events.find(e=>e.id===(d.detail||d.id)));
 if(a.id==='retry')return loadData();
 if(a.id==='calendar')return calendar();
 if(a.id==='lang'){
   lang=lang==='zh'?'en':'zh';set('radar-language',lang);controls();
 }else if(d.tab){tab=d.tab;reset()}
 else if(d.view){view=d.view;set('radar-view',view)}
 else if('reset' in d)reset();
 else if('pick' in d){
   if(a.closest('.stats')){tab='live';reset()}
   pick=pick===d.pick?'':d.pick;
   if(pick==='funded')opts.travel='';
   if(pick==='open')opts.status='';
 }else return;
 render();
 if(a.closest('.stats'))$('#events').scrollIntoView();
});
$('#q').oninput=()=>render();
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!$('dialog[open]')&&e.target!==$('#q')){
   e.preventDefault();$('#q').focus();
 }
});
function calendar(){
 const utc=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const stamp=utc(new Date());
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hardware Radar//Deadlines//EN'];
 let n=0;
 for(const e of shown.filter(e=>!archived(e)))for(const {at,type} of e.deadlines){
   if(time(at)<Date.now())continue;
   const start=at.length===10?';VALUE=DATE:'+at.replaceAll('-',''):':'+utc(new Date(at));
   const title=(label(types,type)+' · '+name(e)).replace(/([\\,;])/g,'\\$1').replace(/\r?\n/g,'\\n');
   lines.push('BEGIN:VEVENT','UID:'+e.id+'-'+type+'-'+at.slice(0,10)+'@alexdrives.github.io','DTSTAMP:'+stamp,'DTSTART'+start,'SUMMARY:'+title,'URL:'+e.url,'END:VEVENT');
   n++;
 }
 lines.push('END:VCALENDAR','');
 const file=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
 const a=document.createElement('a');a.href=file;a.download='radar.ics';a.click();setTimeout(()=>URL.revokeObjectURL(file),5000);
 toast(n+t(' 个截止日已导出| deadlines exported'));
}
async function loadData(){
 const board=$('#board');
 board.setAttribute('aria-busy','true');
 board.innerHTML='';
 try{
   const res=await fetch(DATA_URL+'?v=20261226b',{cache:'no-cache',signal:AbortSignal.timeout(15000)});
   if(!res.ok)throw Error('data unavailable');
   const data=await res.json();
   events=data.events.map(e=>({...e,deadlines:e.deadlines||[],travel:e.travel||{status:'unknown'}}));
   $('#updated').textContent=data.last_updated;
   render();
 }catch(err){
   board.innerHTML='<div class="empty">'+t('暂时无法读取数据|Data unavailable')+' <button id="retry">'+t('重试|Retry')+'</button> · '+anchor('https://github.com/AlexDrives/hardware-hackathon-radar','GitHub')+'</div>';
 }finally{board.setAttribute('aria-busy','false')}
}
controls();
loadData();
