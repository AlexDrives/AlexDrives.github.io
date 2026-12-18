const DATA_URL = "https://raw.githubusercontent.com/AlexDrives/hardware-hackathon-radar/main/data/hackathons.json";

const copy = {
  zh: {
    nav_events: "活动", nav_source: "数据与源码 ↗", eyebrow: "全球硬件创造活动 · 持续更新",
    headline: "把想法<br><em>做进现实。</em>", lede: "为硬件创客、机器人开发者与具身 AI 团队整理值得参加的黑客松和挑战赛。",
    explore: "探索活动", updated_label: "最近核验", global_entry: "面向全球的机会优先", index_label: "活动雷达",
    stat_open: "开放报名", stat_tracked: "追踪活动", stat_regions: "海内外 · 线上与线下", dataset_link: "查看结构化数据",
    section_kicker: "FIELD NOTES · 01—33", section_title: "正在发生的<br><em>创造机会。</em>",
    section_intro: "从周末原型冲刺到长期开放挑战，找到下一个值得动手的现场。",
    search_placeholder: "搜索活动、硬件或地区", filter_status: "报名状态", filter_region: "地区",
    status_all: "所有状态", status_open: "开放中", status_soon: "即将开放", status_reference: "往届与参考", status_unverified: "待核实",
    region_all: "所有地区", region_global: "全球线上", region_china: "中国", region_na: "北美", region_europe: "欧洲",
    empty: "没有符合条件的活动，试试其他筛选。", data_note: "活动信息会变化。报名资格、截止日期和硬件要求请以主办方页面为准。",
    contribute: "一起补充 ↗", footer: "为走出屏幕的创意而建。",
    inspect_btn: "详情与作品", action: "官网", visit_official: "访问赛事官网",
    modal_brief_title: "赛事简要信息", modal_gallery_title: "参考图片与视觉", modal_projects_title: "参考作品与案例",
    visit_project: "查看作品 / 资料 ↗",
    reg_window: "报名窗口", eligibility: "参与资格", hardware: "硬件与工具", prize: "奖项", notes: "备注", verified: "核验日期",
    format: {online: "线上", "in-person": "线下", hybrid: "混合"},
    region: {Global: "全球", China: "中国", "North America": "北美", Europe: "欧洲"},
    status: {open: "开放报名", opening_soon: "即将开放", interest_only: "意向登记", closed: "报名结束", ended: "已结束", unverified: "待核实"},
    results: (shown, total) => `显示 ${shown} / ${total} 场`, load_error: "暂时无法读取公开活动数据，请稍后刷新。"
  },
  en: {
    nav_events: "Events", nav_source: "Data & source ↗", eyebrow: "GLOBAL HARDWARE EVENTS · LIVE INDEX",
    headline: "Ideas made<br><em>physical.</em>", lede: "A curated guide to hackathons and challenges for hardware makers, robotics builders, and embodied AI teams.",
    explore: "Explore events", updated_label: "Last verified", global_entry: "Global entry opportunities first", index_label: "Event radar",
    stat_open: "Open now", stat_tracked: "Events tracked", stat_regions: "Worldwide · online & in person", dataset_link: "Browse structured data",
    section_kicker: "FIELD NOTES · 01—33", section_title: "A world of<br><em>things to build.</em>",
    section_intro: "From weekend prototype sprints to long-running open challenges, find your next reason to make.",
    search_placeholder: "Search events, hardware, or region", filter_status: "Registration status", filter_region: "Region",
    status_all: "All statuses", status_open: "Open now", status_soon: "Coming soon", status_reference: "Past & references", status_unverified: "Unverified",
    region_all: "All regions", region_global: "Global online", region_china: "China", region_na: "North America", region_europe: "Europe",
    empty: "No events match these filters. Try another combination.", data_note: "Event details change. Confirm eligibility, deadlines, and hardware requirements with the organizer.",
    contribute: "Contribute ↗", footer: "For ideas that reach beyond the screen.",
    inspect_btn: "Brief & works", action: "Site", visit_official: "Visit official site",
    modal_brief_title: "Event Brief & Key Facts", modal_gallery_title: "Reference Visuals", modal_projects_title: "Reference Works & Benchmarks",
    visit_project: "View project / archive ↗",
    reg_window: "Registration", eligibility: "Eligibility", hardware: "Hardware & tools", prize: "Prizes", notes: "Notes", verified: "Verified",
    format: {online: "Online", "in-person": "In person", hybrid: "Hybrid"},
    region: {Global: "Global", China: "China", "North America": "North America", Europe: "Europe"},
    status: {open: "Registration open", opening_soon: "Opening soon", interest_only: "Interest only", closed: "Registration closed", ended: "Ended", unverified: "Unverified"},
    results: (shown, total) => `${shown} / ${total} events`, load_error: "The public event data could not be loaded. Please refresh in a moment."
  }
};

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

function escapeXml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
}

function buildBlueprintSvg(event, lang, mode) {
  const isZh = lang === "zh";
  const title = escapeXml((event.name || "").slice(0, 42));
  const loc = escapeXml((event.location || "Global").slice(0, 40));
  const dates = escapeXml((event.event_dates || "TBD").slice(0, 40));
  const cats = (event.category || ["hardware"]).slice(0, 3).map((c) => c.toUpperCase()).join(" · ");
  const stack = escapeXml((event.hardware_or_stack || "Hardware / Robotics / Edge AI").slice(0, 56));
  const badge = mode === "blueprint"
    ? (isZh ? "FIELD BRIEF · 赛事蓝图" : "FIELD BRIEF · EVENT BLUEPRINT")
    : (isZh ? "STACK & RADAR · 硬件参考" : "STACK & RADAR · HARDWARE SPEC");
  const bg = mode === "blueprint" ? "#153b32" : "#f4f4ee";
  const fg = mode === "blueprint" ? "#fffef9" : "#17231f";
  const sub = mode === "blueprint" ? "#b7d3c4" : "#5a6860";
  const accent = mode === "blueprint" ? "#c6ef55" : "#153b32";
  const gridColor = mode === "blueprint" ? "rgba(198,239,85,0.12)" : "rgba(21,59,50,0.08)";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <rect width="800" height="450" fill="${bg}"/>
    <g stroke="${gridColor}" stroke-width="1">
      <line x1="0" y1="90" x2="800" y2="90"/><line x1="0" y1="180" x2="800" y2="180"/>
      <line x1="0" y1="270" x2="800" y2="270"/><line x1="0" y1="360" x2="800" y2="360"/>
      <line x1="160" y1="0" x2="160" y2="450"/><line x1="320" y1="0" x2="320" y2="450"/>
      <line x1="480" y1="0" x2="480" y2="450"/><line x1="640" y1="0" x2="640" y2="450"/>
    </g>
    <circle cx="670" cy="145" r="88" fill="none" stroke="${accent}" stroke-opacity="0.32" stroke-width="1.5"/>
    <circle cx="670" cy="145" r="52" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 5"/>
    <circle cx="670" cy="145" r="7" fill="${accent}"/>
    <text x="48" y="64" fill="${accent}" font-family="ui-monospace, monospace" font-size="14" letter-spacing="2">${badge}</text>
    <text x="48" y="138" fill="${fg}" font-family="Georgia, serif" font-size="30" font-weight="600">${title}</text>
    <text x="48" y="182" fill="${sub}" font-family="ui-monospace, monospace" font-size="15">${escapeXml(cats)}</text>
    <rect x="48" y="230" width="704" height="1" fill="${gridColor}"/>
    <text x="48" y="274" fill="${sub}" font-family="ui-monospace, monospace" font-size="13">DATES · ${dates}</text>
    <text x="48" y="306" fill="${sub}" font-family="ui-monospace, monospace" font-size="13">VENUE · ${loc}</text>
    <text x="48" y="352" fill="${fg}" font-family="system-ui, sans-serif" font-size="15">${stack}</text>
    <text x="48" y="408" fill="${accent}" font-family="ui-monospace, monospace" font-size="12">HARDWARE HACKATHON RADAR · ALEXDRIVES</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function getEventEnrichment(event, lang) {
  const custom = EVENT_CATALOG[event.id] || {};
  const isZh = lang === "zh";

  const briefFromJson = event.brief && (typeof event.brief === "string" ? event.brief : event.brief[lang] || event.brief.zh || event.brief.en);
  const briefFromCatalog = custom.brief && (custom.brief[lang] || custom.brief.zh || custom.brief.en);
  const fallbackBrief = isZh
    ? `${event.name}（${copy.zh.format[event.format] || event.format} · ${event.location || "线上"}）。${event.hardware_or_stack || ""} ${event.notes || ""}`.trim()
    : `${event.name} (${copy.en.format[event.format] || event.format} · ${event.location || "Online"}). ${event.hardware_or_stack || ""} ${event.notes || ""}`.trim();
  const brief = briefFromJson || briefFromCatalog || fallbackBrief;

  const rawImages = Array.isArray(event.images) && event.images.length
    ? event.images
    : (custom.images || []);

  const images = [
    ...rawImages.map((img) => ({
      src: img.src || img.url,
      caption: typeof img.caption === "string" ? img.caption : (img.caption?.[lang] || img.caption?.zh || img.caption?.en || event.name),
      fallbackSrc: buildBlueprintSvg(event, lang, "blueprint")
    })),
    {
      src: buildBlueprintSvg(event, lang, "blueprint"),
      caption: isZh ? "赛事核心信息与赛道概览卡" : "Event overview & track blueprint",
      fallbackSrc: buildBlueprintSvg(event, lang, "blueprint")
    }
  ];
  if (images.length < 2) {
    images.push({
      src: buildBlueprintSvg(event, lang, "stack"),
      caption: isZh ? "硬件平台与参赛规格参考" : "Hardware stack & specification card",
      fallbackSrc: buildBlueprintSvg(event, lang, "stack")
    });
  }

  let projects = [];
  if (Array.isArray(event.projects) && event.projects.length) {
    projects = event.projects;
  } else if (custom.projects && custom.projects.length) {
    projects = custom.projects;
  } else {
    const url = validEventUrl(event.url);
    if (url.includes("hackster.io/contests/")) {
      projects.push({
        name: isZh ? "Hackster 官方参赛作品库" : "Hackster Contest Projects",
        tag: { zh: "官方作品", en: "Official Entries" },
        desc: {
          zh: "查看该赛事已提交的开源硬件方案、BOM 清单与复现教程。",
          en: "Browse public hardware entries, BOMs, and build logs on Hackster."
        },
        url: url.replace(/\/$/, "") + "/projects"
      });
    } else {
      projects.push({
        name: isZh ? `${event.name} 官方页面与赛题指南` : `${event.name} Official Guide`,
        tag: { zh: "官方资料", en: "Official Info" },
        desc: {
          zh: "查看主办方发布的赛题方向、往届回顾与硬件支持说明。",
          en: "Official organizer portal for tracks, past highlights, and hardware guidelines."
        },
        url
      });
    }
    projects.push({
      name: isZh ? "全球硬件黑客松标杆作品拆解" : "Global Hardware Hackathon Benchmarks",
      tag: { zh: "灵感参考", en: "Benchmarks" },
      desc: {
        zh: "收录 MakeMIT、CMU Build18、MIT Reality Hack 开源作品与 48H 工程铁律。",
        en: "Curated MakeMIT, CMU Build18 & MIT Reality Hack open-source builds and design patterns."
      },
      url: "https://github.com/AlexDrives/hardware-hackathon-radar/blob/main/docs/makemit-and-benchmarks.md"
    });
  }

  return {
    brief,
    images,
    projects: projects.map((p) => ({
      name: typeof p.name === "string" ? p.name : (p.name?.[lang] || p.name?.zh || ""),
      tag: typeof p.tag === "string" ? p.tag : (p.tag?.[lang] || p.tag?.zh || ""),
      desc: typeof p.desc === "string" ? p.desc : (p.desc?.[lang] || p.desc?.zh || ""),
      url: validEventUrl(p.url)
    }))
  };
}

let language = localStorage.getItem("radar-language") === "en" ? "en" : "zh";
let events = [];
let activeEventId = null;
let lastFocusedCard = null;
const byId = (id) => document.getElementById(id);
const grid = byId("event-grid");
const safeText = (value) => String(value ?? "");

function setLanguage(next) {
  language = next;
  localStorage.setItem("radar-language", language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[language][element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[language][element.dataset.i18nPlaceholder];
  });
  byId("language-toggle").textContent = language === "zh" ? "EN" : "中文";
  byId("language-toggle").setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
  byId("search").setAttribute("aria-label", copy[language].search_placeholder);
  byId("status-filter").setAttribute("aria-label", copy[language].filter_status);
  byId("region-filter").setAttribute("aria-label", copy[language].filter_region);
  renderEvents();
  if (activeEventId) {
    const current = events.find((item) => item.id === activeEventId);
    if (current) populateEventModal(current);
  }
}

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = safeText(text);
  return node;
}

function validEventUrl(raw) {
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "https://github.com/AlexDrives/hardware-hackathon-radar";
  } catch {
    return "https://github.com/AlexDrives/hardware-hackathon-radar";
  }
}

function statusGroup(status) {
  if (status === "open") return "open";
  if (status === "opening_soon" || status === "interest_only") return "soon";
  if (status === "unverified") return "unverified";
  return "reference";
}

function createEventCard(event) {
  const t = copy[language];
  const card = make("article", "event-card");
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${event.name} — ${t.inspect_btn}`);
  card.dataset.eventId = event.id;

  const top = make("div", "card-top");
  const status = make("span", `status-pill ${statusGroup(event.registration_status)}`, t.status[event.registration_status] || t.status.unverified);
  const region = make("span", "region-label", `${t.region[event.region] || event.region} · ${t.format[event.format] || event.format}`);
  top.append(status, region);

  const title = make("h3", "card-title", event.name);
  const meta = make("div", "card-meta");
  if (event.event_dates) meta.append(make("span", "", `◷ ${event.event_dates}`));
  if (event.location) meta.append(make("span", "", `⌖ ${event.location}`));

  const descriptionText = event.hardware_or_stack || event.eligibility || event.notes || "";
  const description = make("p", "card-description", descriptionText);

  const bottom = make("div", "card-bottom");
  const categories = make("div", "category-list");
  (event.category || []).slice(0, 3).forEach((category) => categories.append(make("span", "category", category.replaceAll("-", " "))));

  const actions = make("div", "card-actions");
  const inspectBtn = make("button", "card-inspect-btn", t.inspect_btn);
  inspectBtn.type = "button";
  inspectBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEventModal(event, card);
  });

  const link = make("a", "event-link");
  link.href = validEventUrl(event.url);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(document.createTextNode(t.action), make("span", "", "↗"));
  link.addEventListener("click", (e) => e.stopPropagation());

  actions.append(inspectBtn, link);
  bottom.append(categories, actions);
  card.append(top, title, meta, description, bottom);

  card.addEventListener("click", () => openEventModal(event, card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEventModal(event, card);
    }
  });
  return card;
}

function populateEventModal(event) {
  const t = copy[language];
  const enriched = getEventEnrichment(event, language);

  const badges = byId("modal-badges");
  const statusPill = make("span", `status-pill ${statusGroup(event.registration_status)}`, t.status[event.registration_status] || t.status.unverified);
  const regionLabel = make("span", "region-label", `${t.region[event.region] || event.region} · ${t.format[event.format] || event.format}`);
  badges.replaceChildren(statusPill, regionLabel);

  byId("modal-title").textContent = safeText(event.name);
  const modalMeta = byId("modal-meta");
  const metaNodes = [];
  if (event.event_dates) metaNodes.push(make("span", "", `◷ ${event.event_dates}`));
  if (event.location) metaNodes.push(make("span", "", `⌖ ${event.location}`));
  modalMeta.replaceChildren(...metaNodes);

  const officialLink = byId("modal-official-link");
  officialLink.href = validEventUrl(event.url);
  byId("modal-verified").textContent = event.last_verified ? `${t.verified} · ${event.last_verified}` : "";
  byId("modal-brief").textContent = enriched.brief;

  const factsEl = byId("modal-facts");
  const factRows = [
    [t.reg_window, event.registration_window],
    [t.prize, event.prize_pool],
    [t.eligibility, event.eligibility],
    [t.hardware, event.hardware_or_stack],
    [t.notes, event.notes]
  ];
  const factNodes = [];
  factRows.forEach(([label, val]) => {
    if (!val) return;
    const box = make("div", "modal-fact");
    box.append(make("dt", "", label), make("dd", "", val));
    factNodes.push(box);
  });
  factsEl.replaceChildren(...factNodes);

  const galleryEl = byId("modal-gallery");
  const galleryNodes = enriched.images.map((item) => {
    const fig = make("figure", "gallery-item");
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      if (img.src !== item.fallbackSrc) img.src = item.fallbackSrc;
    });
    const cap = make("figcaption", "", item.caption);
    fig.append(img, cap);
    fig.addEventListener("click", () => openLightbox(img.src, item.caption));
    return fig;
  });
  galleryEl.replaceChildren(...galleryNodes);

  const projectsEl = byId("modal-projects");
  const projectNodes = enriched.projects.map((proj) => {
    const pCard = make("article", "project-card");
    const head = make("div", "project-head");
    head.append(make("h4", "project-name", proj.name));
    if (proj.tag) head.append(make("span", "project-tag", proj.tag));
    const desc = make("p", "project-desc", proj.desc);
    const link = make("a", "project-link", t.visit_project);
    link.href = proj.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    pCard.append(head, desc, link);
    return pCard;
  });
  projectsEl.replaceChildren(...projectNodes);
}

function openEventModal(event, triggerEl) {
  activeEventId = event.id;
  lastFocusedCard = triggerEl || document.activeElement;
  populateEventModal(event);
  const modal = byId("event-modal");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-scroll").scrollTop = 0;
  byId("modal-close").focus();
}

function closeEventModal() {
  const modal = byId("event-modal");
  if (modal.hidden) return;
  modal.hidden = true;
  activeEventId = null;
  document.body.classList.remove("modal-open");
  if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
    lastFocusedCard.focus();
  }
}

function openLightbox(src, caption) {
  byId("lightbox-img").src = src;
  byId("lightbox-img").alt = caption;
  byId("lightbox-caption").textContent = caption;
  byId("image-lightbox").hidden = false;
  byId("lightbox-close").focus();
}

function closeLightbox() {
  const box = byId("image-lightbox");
  if (box.hidden) return;
  box.hidden = true;
  byId("lightbox-img").src = "";
}

function renderEvents() {
  if (!events.length) return;
  const statusFilter = byId("status-filter").value;
  const regionFilter = byId("region-filter").value;
  const query = byId("search").value.trim().toLocaleLowerCase();
  const order = {open: 0, soon: 1, unverified: 2, reference: 3};
  const filtered = events.filter((event) => {
    const matchesStatus = statusFilter === "all" || statusGroup(event.registration_status) === statusFilter;
    const matchesRegion = regionFilter === "all" || event.region === regionFilter;
    const haystack = [event.name, event.region, event.location, event.event_dates, event.registration_window,
      event.eligibility, event.hardware_or_stack, event.prize_pool, event.notes, ...(event.category || [])]
      .join(" ").toLocaleLowerCase();
    return matchesStatus && matchesRegion && (!query || haystack.includes(query));
  }).sort((a, b) => order[statusGroup(a.registration_status)] - order[statusGroup(b.registration_status)]);

  grid.replaceChildren(...filtered.map(createEventCard));
  grid.setAttribute("aria-busy", "false");
  byId("empty-state").hidden = filtered.length > 0;
  byId("result-count").textContent = copy[language].results(filtered.length, events.length);
}

async function loadData() {
  try {
    const response = await fetch(DATA_URL, {cache: "no-cache"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    events = Array.isArray(data.events) ? data.events : [];
    const openCount = events.filter((event) => event.registration_status === "open").length;
    byId("count-open").textContent = String(openCount).padStart(2, "0");
    byId("count-total").textContent = String(events.length).padStart(2, "0");
    byId("updated-date").textContent = safeText(data.last_updated || "—");
    renderEvents();
  } catch {
    grid.setAttribute("aria-busy", "false");
    const error = make("p", "load-error", copy[language].load_error);
    grid.replaceChildren(error);
  }
}

byId("language-toggle").addEventListener("click", () => setLanguage(language === "zh" ? "en" : "zh"));
byId("search").addEventListener("input", renderEvents);
byId("status-filter").addEventListener("change", renderEvents);
byId("region-filter").addEventListener("change", renderEvents);
byId("modal-close").addEventListener("click", closeEventModal);
byId("lightbox-close").addEventListener("click", closeLightbox);
document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeEventModal));
document.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!byId("image-lightbox").hidden) {
      closeLightbox();
    } else if (!byId("event-modal").hidden) {
      closeEventModal();
    }
  }
});

setLanguage(language);
loadData();
