// EVERYTHING ON THE SITE COMES FROM THIS FILE.
// Leave a field "" or [] and visitors don't see it. You see a dashed box telling you what to put there.
// Pictures and videos go in media/<the game's id>/ and you only write the file name here.
//
// Two languages: write t("English", "ไทย"). Leave the Thai "" and Thai readers see the English.
// Names and file names that are the same in both stay plain, like "Unity 6".

const t = (en, th) => ({ en, th });

// The skill each section shows. Every game picks from this list, in this order, so the buttons always match.
const SKILL = {
  design: t("Game design", "ออกแบบเกม"),
  decisions: t("Design decisions", "เหตุผลในการออกแบบ"),
  ui: t("UI and UX", "UI และ UX"),
  feedback: t("Feedback", "Feedback"),
  programming: t("Programming", "เขียนโปรแกรม"),
  techart: t("Tech art and sound", "Technical art และเสียง"),
};

const ME = {
  name: "WHATCHA! Games",
  role: t("Game designer and programmer", "นักออกแบบเกมและ programmer"),
  intro: t("I design game systems and build them, in Unity, Unreal and Roblox.",
    "ออกแบบระบบเกมและลงมือสร้างเอง ทั้งใน Unity, Unreal และ Roblox"),

  // The Contact section at the bottom of the home page. Files go in the media folder.
  person: t("Pakim Watcharapravit", ""),   // your name, it becomes the title
  photo: "me.jpg",
  resume: t("", ""),       // "resume.pdf", and a Thai one if you have it
  about: t("", ""),
  email: "stupidkimsoot@gmail.com",
  links: [
    ["GitHub", "https://github.com/timsim-kimsoot"],
    ["itch.io", "https://kimsim-kimsoot.itch.io"],
    // ["LinkedIn", "https://..."],
  ],
  why: t("Why a cheese? Cheese is comfort, and the splash under it is creativity.",
    "ทำไมต้องชีส? ชีสคือความสบายใจ ส่วนที่กระเซ็นอยู่ข้างใต้คือความคิดสร้างสรรค์"),

  // Add as many skills as you want. Copy one { } line and change it.
  // proof: one sentence shown beside the name. Leave it "" and only the name shows.
  // pics: pictures or short MP4s from media/skills/, good for 3D models and particles.
  skills: [
    { name: t("Game design", "ออกแบบเกม"), proof: t("", ""), pics: [] },
    { name: t("Programming", "เขียนโปรแกรม"), proof: t("", ""), pics: [] },
    { name: t("Technical art", "Technical art"), proof: t("", ""), pics: [] },
    { name: t("Particles and VFX", "Particle และ VFX"), proof: t("", ""), pics: [] },
    { name: t("Sound", "เสียง"), proof: t("", ""), pics: [] },
    { name: t("3D modelling", "ปั้น 3D model"), proof: t("", ""), pics: [] },
    { name: t("UI art", "งานภาพ UI"), proof: t("", ""), pics: [] },
  ],
};

const GAMES = [
  {
    id: "fribbles",
    title: "Fribbles",
    big: true,
    color: "#3fa34d",
    line: t("A 2D adventure where you grow from tadpole to frog, one energy bar powers every move, and nothing dies.",
      "เกมผจญภัย 2D ที่คุณเติบโตจากลูกอ๊อดเป็นกบ ทุกท่าใช้พลังงานหลอดเดียวกัน และไม่มีตัวไหนต้องตาย"),
    job: t("I did the programming, technical art, sound implementation and game systems design on a student team of five.",
      "รับผิดชอบการเขียนโปรแกรม technical art การใส่เสียง และการออกแบบระบบเกม ในทีมนักศึกษาห้าคน"),
    logo: "logo.png",
    mascot: "frog.png",
    cover: "still-swing.jpg",
    clip: "clip-growth.mp4",
    reel: "reel.mp4",
    poster: "still-village.jpg",
    play: "",
    links: [
      [t("Play the demo", "เล่น demo"), "https://kimsim-kimsoot.itch.io/fribbles"],
      [t("Play the first version", "เล่น version แรก"), "https://kimsim-kimsoot.itch.io/fribble-demo"],
    ],
    award: {
      title: "Best Game Design",
      event: "Asia Game Talent Showcase 2026",
      text: t("Fribbles was one of 20 student games chosen from across Asia. They were shown at gamescom asia x Thailand Game Show 2026, and the Thai Game Association gave out the awards.",
        "Fribbles เป็นหนึ่งใน 20 เกมฝีมือนักศึกษาที่ได้รับคัดเลือกจากทั่วเอเชีย ทุกเกมได้จัดแสดงในงาน gamescom asia x Thailand Game Show 2026 และสมาคมอุตสาหกรรมซอฟต์แวร์เกมไทย (TGA) เป็นผู้มอบรางวัล"),
      image: "award.jpg",
      link: "https://itch.io/c/8506651/asia-game-talent-showcase-2026-agts-2026",
      linkText: t("See the results", "ดูผลรางวัล"),
    },
    facts: {
      Role: t("Programmer, technical artist, sound, systems design",
        "Programmer, technical artist, เสียง และออกแบบระบบ"),
      Team: t("Five students", "นักศึกษาห้าคน"),
      Time: t("February to November 2026, in development", "กุมภาพันธ์ถึงพฤศจิกายน 2026 กำลังพัฒนา"),
      "Made with": "Unity 6, C#, URP 2D, Shader Graph, HLSL",
      "Plays on": t("PC with mouse and keyboard or a controller, right in the browser", "PC ใช้ mouse กับ keyboard หรือ controller เล่นใน browser ได้เลย"),
    },
    owned: [
      t("The design of the tutorial, both bosses, and the energy, combat and growth systems",
        "ออกแบบ tutorial, boss ทั้งสองตัว และระบบพลังงาน การต่อสู้ และการเติบโต"),
      t("All 142 gameplay scripts, about 25,800 lines of C#",
        "Gameplay script ทั้งหมด 142 ไฟล์ เป็น C# ราว 25,800 บรรทัด"),
      t("Player movement, combat, bosses, critters, rooms, menus and settings",
        "การเคลื่อนไหวของผู้เล่น การต่อสู้ boss, critter, ห้อง เมนู และการตั้งค่า"),
      t("Water, foliage, glow and dissolve effects, plus particle setup",
        "Effect น้ำ ต้นไม้ glow และ dissolve รวมถึงการตั้งค่า particle"),
      t("The audio system, and placing and mixing the sound",
        "ระบบเสียง รวมถึงการวางและ mix เสียงในเกม"),
    ],
    team: [
      t("Co-design", "ร่วมออกแบบเกม"),
      t("Character design and animation", "ออกแบบตัวละครและ animation"),
      t("Environment art, level design and most of the map building", "งานภาพฉาก ออกแบบด่าน และสร้าง map ส่วนใหญ่"),
      t("Interface art, story comic and end credits", "งานภาพ UI, comic เล่าเรื่อง และ end credits"),
    ],
    goal: t("", ""),
    loop: [],
    cases: [
      {
        id: "design",
        name: SKILL.design,
        title: t("Growing up is the skill tree", "การเติบโตคือ skill tree"),
        look: "plain",
        intro: t("Our design document came down to three rules: growth is the gameplay, you are small in a big world, and the environment is the puzzle.",
          "เอกสารออกแบบเกมของทีมสรุปได้เป็นกฎสามข้อ: การเติบโตคือ gameplay คุณตัวเล็กในโลกใบใหญ่ และสภาพแวดล้อมคือ puzzle"),
        gallery: [
          ["still-surface.jpg", t("Tadpole", "ลูกอ๊อด"), t("Swims, dashes and shoots droplets. Slow on land.", "ว่ายน้ำ dash และยิง droplet ได้ แต่เดินบนบกช้า")],
          ["still-lotus.jpg", t("Legged tadpole", "ลูกอ๊อดมีขา"), t("Walks and jumps at full speed.", "เดินและกระโดดได้เต็มความเร็ว")],
          ["still-climb.jpg", t("Froglet", "กบน้อย"), t("Climbs walls and gains a charged hop.", "ปีนกำแพงได้ และได้ท่า charged hop")],
          ["still-swing.jpg", t("Frog", "กบ"), t("Grabs food and swings with its tongue.", "ใช้ลิ้นคว้าอาหารและโหนตัว")],
        ],
        flow: {
          title: t("How the game plays", "เกมนี้เล่นอย่างไร"),
          steps: [
            { do: t("Explore a new room", "สำรวจห้องใหม่") },
            { ask: t("Enough energy?", "พลังงานพอไหม?"), no: t("Eat. Stun a flea or shoot down some moss", "หาอะไรกิน stun ไรน้ำ หรือยิงมอสให้ร่วงลงมา") },
            { ask: t("Got the move for it?", "มีท่าที่ต้องใช้ไหม?"), no: t("Leave it and come back when you have grown", "ข้ามไปก่อน แล้วกลับมาใหม่ตอนโตขึ้น") },
            { do: t("Spend energy to get through", "ใช้พลังงานเพื่อผ่านไปให้ได้") },
            { ask: t("Creature in the way?", "มีตัวอะไรขวางทางไหม?"), yes: t("Daze it, then dash in while it is stunned", "ทำให้มึน แล้ว dash ใส่ตอนมันติด stun") },
            { end: t("Grow into the next stage and get a new move", "โตขึ้นอีกขั้น และได้ท่าใหม่") },
          ],
          back: t("New moves open old places", "ท่าใหม่เปิดทางในที่เก่า"),
          note: t("The demo goes round this loop three times, from tadpole to frog.", "Demo วน loop นี้สามรอบ ตั้งแต่ลูกอ๊อดจนเป็นกบ"),
        },
        wins: [
          [t("1 bar", "1 หลอด"), t("Made one energy bar pay for every move", "ให้ทุกท่าใช้พลังงานหลอดเดียวกัน"), t("In the first version it refilled by itself in three seconds. Now it comes from food, so hunting is part of every plan.",
            "Version แรกพลังงานเต็มเองในสามวินาที ตอนนี้ต้องได้จากอาหาร การหาของกินจึงเป็นส่วนหนึ่งของทุกแผน")],
          ["0 HP", t("Took hit points out of the game", "ตัดค่า HP ออกจากเกม"), t("The energy you spend on a hit builds the creature's daze until it is stunned. Nothing dies: you scare it off, tire it out or eat it.",
            "พลังงานที่ใช้โจมตีจะสะสมเป็น daze จนมันติด stun ไม่มีตัวไหนตาย มีแค่ตกใจหนี หมดแรง หรือโดนกิน")],
        ],
        bars: {
          title: t("Energy for a full charge, out of 60", "พลังงานที่ใช้เมื่อ charge เต็ม จากทั้งหมด 60"),
          max: 60,
          items: [[t("Droplet", "Droplet"), 10], [t("Air dash", "Air dash"), 10], [t("Tongue", "Tongue"), 20], [t("Hop", "Hop"), 45], [t("Dash", "Dash"), 60]],
          note: t("Droplets are cheap so players can keep trying a puzzle. A full dash spends everything, so it has to be the right moment.",
            "Droplet ใช้พลังงานน้อย ผู้เล่นจึงลองแก้ puzzle ได้เรื่อย ๆ ส่วน dash เต็มแรงใช้หมดทั้งหลอด จึงต้องเลือกจังหวะให้ดี"),
        },
      },
      {
        id: "tutorial",
        name: SKILL.decisions,
        title: t("The tutorial gives you a reason first", "Tutorial ที่ให้เหตุผลก่อน"),
        look: "mid",
        intro: t("Each room starts with a problem the tadpole has. The button comes after you already want to press it.",
          "แต่ละห้องเริ่มจากปัญหาของลูกอ๊อดก่อน แล้วค่อยบอกปุ่มตอนที่ผู้เล่นอยากกดอยู่แล้ว"),
        gallery: [
          ["tut-eat.jpg", t("“So hungry…”", "“หิวจัง…”"), t("Your energy is empty and a flea swims past. You dash into it to eat.", "พลังงานหมดหลอด แล้วมีไรน้ำว่ายผ่านมา ต้อง dash เข้าไปกิน")],
          ["tut-charge.jpg", t("“Roots blocking!”", "“รากไม้ขวางทาง!”"), t("A quick dash bounces off, so you learn to hold the key and charge it.", "Dash เร็ว ๆ แล้วเด้งออก จึงได้เรียนรู้ว่าต้องกดค้างเพื่อ charge")],
          ["tut-aim.jpg", t("“Moss is too high”", "“มอสอยู่สูงไป”"), t("Food hangs out of reach. You aim, shoot it down and eat what falls.", "อาหารอยู่สูงเกินเอื้อม ต้องเล็ง ยิงให้ร่วง แล้วกินสิ่งที่ตกลงมา")],
          ["tut-boss.jpg", t("The first boss", "Boss ตัวแรก"), t("It needs all three. If you run low, moss is hanging above the fight.", "ต้องใช้ครบทั้งสามอย่าง ถ้าพลังงานใกล้หมด มีมอสห้อยอยู่เหนือสนาม")],
        ],
        wins: [
          [t("12 sec", "12 วิ"), t("Made hints wait until you are stuck", "ให้ hint รอจนผู้เล่นติดจริง ๆ"), t("Most rooms stay quiet for 12 seconds before they help. Players who get it never see the hint.",
            "ห้องส่วนใหญ่จะเงียบไว้ 12 วินาทีก่อนจะช่วย ใครเข้าใจแล้วจะไม่เห็น hint เลย")],
          [t("11 to 1", "11 เหลือ 1"), t("Replaced 11 one-off tutorial scripts with one", "ยุบ tutorial script 11 ตัวให้เหลือตัวเดียว"), t("Every room now uses the same component: a goal, a reason, a prompt and a hint. Changing a lesson takes no code.",
            "ทุกห้องใช้ component เดียวกัน มีเป้าหมาย เหตุผล ข้อความบอกปุ่ม และ hint จะเปลี่ยนบทเรียนก็ไม่ต้องแก้ code")],
        ],
      },
      {
        id: "boss",
        name: SKILL.decisions,
        title: t("One boss, four versions", "Boss หนึ่งตัว สี่ version"),
        look: "deep",
        intro: t("The diving beetle is the first boss, so it has to teach how bosses work. It took a few tries.",
          "ด้วงดิ่งเป็น boss ตัวแรก จึงต้องสอนให้รู้ว่า boss ในเกมนี้สู้อย่างไร กว่าจะลงตัวก็แก้อยู่หลายรอบ"),
        wins: [
          [t("June", "มิ.ย."), t("Hit points", "ใช้ค่า HP"), t("It had 10 and ignored most attacks. When to hit it was not obvious.", "มี HP 10 และไม่สะเทือนกับการโจมตีส่วนใหญ่ ดูไม่ออกเลยว่าต้องตีตอนไหน")],
          [t("July", "ก.ค."), t("Daze instead of damage", "เปลี่ยน damage เป็น daze"), t("Dashes add up until it is stunned, and then a charged dash tires it out. In the intro it crashes and stuns itself, so you see the weak moment before you fight.",
            "Dash ใส่ไปเรื่อย ๆ จนมันติด stun แล้ว charge dash ใส่อีกทีเพื่อให้มันหมดแรง ในฉากเปิดตัวมันพุ่งชนกำแพงจนติด stun เอง ผู้เล่นจึงเห็นจุดอ่อนก่อนเริ่มสู้")],
          [t("Aug", "ส.ค."), t("Easier to read", "อ่านทางง่ายขึ้น"), t("Every hit counts, even a droplet. Its charge path fills up before it strikes.", "ทุกการโจมตีมีผล แม้แต่ droplet และเส้นทางที่ boss จะพุ่งจะค่อย ๆ เต็มก่อนที่มันจะพุ่งจริง")],
          [t("Nov", "พ.ย."), t("Made for how people really play", "ปรับตามวิธีที่คนเล่นจริง"), t("At the show, players spammed quick dashes until it was stunned. They skipped the text and never tried a charged hit. So now every stun they cause tires it out too.",
            "ตอนจัดแสดง ผู้เล่น spam dash จนมันติด stun ไม่อ่านข้อความและไม่เคยลอง charge ตอนนี้ทุกครั้งที่ผู้เล่นทำให้มันติด stun มันจึงหมดแรงลงด้วย")],
        ],
        media: [{ file: "clip-beetle.mp4", poster: "still-beetle.jpg", caption: t("The November version. The pale strip is where it is about to charge.",
          "Version เดือนพฤศจิกายน แถบสีจางคือทางที่มันกำลังจะพุ่ง") }],
      },
      {
        id: "feedback",
        name: SKILL.feedback,
        title: t("What the show changed", "สิ่งที่เปลี่ยนไปหลังจัดแสดง"),
        look: "plain",
        intro: t("In every playtest the complaint was the controls. About a week after the show, a new build fixed that and three more things.",
          "ทุกครั้งที่ให้คนลองเล่น สิ่งที่โดนบ่นเสมอคือการควบคุม ราวหนึ่งสัปดาห์หลังจบงาน build ใหม่แก้เรื่องนี้พร้อมกับอีกสามเรื่อง"),
        changes: {
          head: [t("At the show", "ตอนจัดแสดง"), t("Playable now", "Version ที่เล่นได้ตอนนี้")],
          rows: [
            [t("Controls", "การควบคุม"), t("Dash on Q, hop on E.", "Dash กด Q ส่วน hop กด E"), t("Q does both: a dash in water, a hop on land, and a new quick dash in the air.", "กด Q ปุ่มเดียว ในน้ำคือ dash บนบกคือ hop และเพิ่มท่า air dash กลางอากาศ")],
            [t("Hop", "Hop"), t("Slid forward along the floor.", "ไถลไปข้างหน้าติดพื้น"), t("Takes off and lands in a curve.", "ลอยตัวขึ้นและลงเป็นเส้นโค้ง")],
            [t("Energy", "พลังงาน"), t("A full droplet cost half the bar, and the strongest dash cost more than a whole one.", "Droplet ที่ charge เต็มใช้ครึ่งหลอด ส่วน dash แรงสุดใช้มากกว่าหนึ่งหลอดเต็ม"), t("A droplet costs a sixth, so you can miss and try again. The strongest dash costs exactly one bar.", "Droplet เหลือหนึ่งในหก ยิงพลาดก็ลองใหม่ได้ ส่วน dash แรงสุดใช้พอดีหนึ่งหลอด")],
            [t("Boss", "Boss"), t("Stuns lasted 2.5 seconds and did not count towards winning.", "ติด stun แค่ 2.5 วินาที และไม่ได้ทำให้ใกล้ชนะขึ้น"), t("They last 6 seconds, and stunning it enough wins. Charged hits are still faster.", "ติด stun นาน 6 วินาที และทำให้ติด stun มากพอก็ชนะได้ แต่ charge dash ใส่ยังเร็วกว่า")],
          ],
        },
        media: [{ file: "clip-onekey.mp4", poster: "still-onekey.jpg", caption: t("The new hop, on the same key as the dash.", "Hop แบบใหม่ ใช้ปุ่มเดียวกับ dash") }],
      },
      {
        id: "first-version",
        name: SKILL.feedback,
        title: t("Built again from the ground up", "สร้างใหม่ตั้งแต่ศูนย์"),
        look: "light",
        intro: t("The first demo was ready in April 2026, and in July we started over. It plays much the same, but it feels like a different game. My teammates redrew the world while I rebuilt the movement, the combat and the tutorial.",
          "Demo แรกเสร็จในเดือนเมษายน 2026 แล้วเดือนกรกฎาคมก็เริ่มใหม่หมด วิธีเล่นยังคล้ายเดิม แต่ความรู้สึกตอนเล่นต่างกันคนละเกม เพื่อนร่วมทีมวาดโลกขึ้นใหม่ ส่วนการเคลื่อนไหว การต่อสู้ และ tutorial ก็รื้อเขียนใหม่ทั้งหมด"),
        versus: [
          [t("Learning to charge", "เรียนรู้การ charge"), { file: "first-tutorial.mp4", poster: "first-tutorial.jpg" }, { file: "clip-charge.mp4", poster: "tut-charge.jpg" },
            t("A sign in the water told you to hold the button. Now roots block the way and you find out why.", "แต่ก่อนมีป้ายในน้ำบอกให้กดค้าง ตอนนี้มีรากไม้ขวางทาง แล้วผู้เล่นได้รู้เองว่าต้อง charge ไปทำไม")],
          [t("The first boss", "Boss ตัวแรก"), { file: "first-boss.mp4", poster: "first-boss.jpg" }, { file: "clip-boss.mp4", poster: "still-boss-telegraph.jpg" },
            t("You shot a dragonfly three times, broke the cattail it landed on, and repeated that. Now you watch the beetle aim and bait it into the wall.", "แต่ก่อนยิงแมลงปอสามที ทำลายต้นธูปฤๅษีที่มันเกาะ แล้ววนซ้ำ ตอนนี้ต้องดูด้วงเล็ง แล้วล่อให้มันชนกำแพง")],
          [t("Crossing on leaves", "ข้ามด้วยใบไม้"), { file: "first-garden.mp4", poster: "first-garden.jpg" }, { file: "clip-lotus-bloom.mp4", poster: "still-lotus.jpg" },
            t("Leaves were only platforms. Now they hold water: shoot droplets in to fill one, then swim and dash to the next.", "แต่ก่อนใบไม้เป็นแค่ที่เหยียบ ตอนนี้ใส่น้ำได้ ยิง droplet เติมให้เต็ม แล้วว่ายและ dash ไปใบถัดไป")],
        ],
        links: [
          [t("Play the first version", "เล่น version แรก"), "https://kimsim-kimsoot.itch.io/fribble-demo"],
          [t("Play the new one", "เล่น version ใหม่"), "https://kimsim-kimsoot.itch.io/fribbles"],
        ],
      },
      {
        id: "programming",
        name: SKILL.programming,
        title: t("One controller plays as four animals", "Controller เดียว เล่นได้สี่ร่าง"),
        look: "deep",
        wins: [
          [t("4 in 1", "4 ใน 1"), t("Built one player controller that covers four growth stages and six abilities",
            "สร้าง player controller ตัวเดียวที่รองรับการเติบโตสี่ช่วงและหกความสามารถ"), t("Each stage is a data asset with 130 tuning values. No stage is named in the controller, so rebalancing one needs no code.",
            "แต่ละช่วงเป็น data asset ที่มีค่าปรับแต่ง 130 ค่า ใน controller ไม่มีชื่อช่วงไหนเลย จึงปรับ balance ได้โดยไม่ต้องแก้ code")],
          [t("1 for 4", "1 คุม 4"), t("Ran all four charged moves through one shared routine",
            "ใช้ code ชุดเดียวกันกับท่า charge ทั้งสี่ท่า"), t("Droplet, dash, hop and tongue each list their levels, energy and power as data. A fix to charging fixes all four.",
            "Droplet, dash, hop และ tongue เก็บระดับ พลังงาน และความแรงเป็นข้อมูล แก้ระบบ charge ครั้งเดียวจึงได้ผลครบทั้งสี่ท่า")],
          ["0", t("Kept the controller free of direct sound and particle calls",
            "Controller ไม่เรียกเสียงหรือ particle โดยตรงเลย"), t("It fires 28 events instead. Separate visual and audio components listen and add the squash, splash and sound.",
            "แต่ส่ง event 28 แบบแทน แล้ว component ภาพและเสียงที่แยกไว้จะรับไปทำ stretch, splash และเสียง")],
          ["7", t("Built two bosses, a swarm enemy and four critters on two base classes",
            "สร้าง boss สองตัว swarm enemy หนึ่งชนิด และ critter สี่ชนิด จาก base class สองตัว"), t("Stunning enemies and eating critters are each written once, so a new creature only adds its own behaviour.",
            "การ stun ศัตรูและการกิน critter เขียนไว้อย่างละครั้งเดียว ตัวใหม่จึงเพิ่มแค่พฤติกรรมของตัวเอง")],
        ],
        media: [
          { file: "clip-growth.mp4", poster: "still-climb.jpg", caption: t("Same controller, four stages: swimming, leaf hopping, wall climbing, tongue swinging.",
            "Controller เดียวกันทั้งสี่ช่วง: ว่ายน้ำ กระโดดบนใบบัว ปีนกำแพง และโหนตัวด้วยลิ้น") },
        ],
      },
      {
        id: "tech-art",
        name: SKILL.techart,
        title: t("Plants, water and sound", "ต้นไม้ น้ำ และเสียง"),
        look: "mid",
        wins: [
          ["122", t("Made 122 foliage sprites sway and part around characters",
            "ทำให้ sprite ต้นไม้ 122 ชิ้นไหวและแหวกหลบตัวละคร"), t("A Shader Graph with custom HLSL reads up to 16 characters from one shared list, so plants need no bending script.",
            "Shader Graph ที่ใช้ HLSL เขียนเองอ่านตำแหน่งตัวละครได้สูงสุด 16 ตัวจาก list เดียว ต้นไม้จึงไม่ต้องมี script เอนหลบ")],
          ["9", t("Stopped all nine village water surfaces from simulating at once",
            "หยุดไม่ให้ผิวน้ำทั้งเก้าจุดในหมู่บ้าน simulate คลื่นพร้อมกัน"), t("I patched the water engine to freeze waves outside the current room. Frozen water still draws.",
            "แก้ water engine ให้หยุดคลื่นที่อยู่นอกห้องปัจจุบัน โดยผิวน้ำยังแสดงผลตามปกติ")],
          ["16", t("Built positional sound that reuses 16 sources",
            "สร้าง positional sound ที่หมุนเวียนใช้ audio source แค่ 16 ตัว"), t("Busy fights do not keep creating new objects, and four channels keep music, creatures, background and interface balanced.",
            "ฉากต่อสู้ที่วุ่นวายไม่ต้องสร้าง object ใหม่ตลอดเวลา และแยกเป็นสี่ช่องเพื่อปรับ balance ของเพลง สิ่งมีชีวิต ฉากหลัง และ UI")],
        ],
        code: {
          text: `// Plants lean away from anyone close, strongest at the centre
for (int i = 0; i < count; i++)
{
    float4 actor = _FoliageBendActors[i];
    float2 delta = PositionIn.xy - actor.xy;
    float dist = max(length(delta), 1e-4);
    float falloff = saturate(1.0 - dist / max(actor.z, 1e-4));
    push += (delta / dist) * (falloff * falloff * actor.w);
}`,
          caption: t("From FoliageBend.hlsl, the custom function inside the foliage Shader Graph.",
            "จาก FoliageBend.hlsl ซึ่งเป็น custom function ใน Shader Graph ของต้นไม้"),
        },
      },
    ],
    problems: [
      [t("The hop felt like a dash", "Hop แล้วรู้สึกเหมือน dash"), t("The frog left the ground but slid forward flat. Two causes: letting go of the key added extra gravity, and the ground check snapped it back down. I turned both off during takeoff and kept the forward speed, and it became a curved jump.",
        "กบลอยพ้นพื้นแล้วแต่ไถลไปข้างหน้าแบน ๆ สาเหตุมีสองอย่าง คือการปล่อยปุ่มทำให้ gravity เพิ่ม และระบบ ground check ดึงกบกลับลงมา จึงปิดทั้งสองอย่างตอนออกตัวและคงความเร็วไปข้างหน้าไว้ hop ก็โค้งสวยขึ้นทันที")],
      [t("The sky was always black", "ท้องฟ้าดำตลอดเวลา"), t("Unity's 2D renderer never draws a skybox. I drew the gradient on a mesh that fills the camera instead, which also let every room have its own sky colours and blend between them.",
        "2D Renderer ของ Unity ไม่วาด skybox เลย จึงวาด gradient บน mesh ที่คลุมเต็มกล้องแทน ทำให้แต่ละห้องมีสีท้องฟ้าของตัวเองและค่อย ๆ เปลี่ยนเข้าหากันได้ด้วย")],
    ],
    // The empty "" at the end is their contact link. Put it in when they give you one, like "https://their-portfolio"
    people: [
      ["Rungratsamee Faengchai", t("Co-designer, lead UX/UI designer", "Co-designer และหัวหน้าทีม UX/UI"), ""],
      ["Nattaya Sriwattanapong", t("Character design and animation", "ออกแบบตัวละครและ animation"), ""],
      ["Keerati Koonprayoonsawad", t("Environment art and level design", "งานภาพฉากและออกแบบด่าน"), ""],
      ["Peerapat Keatisuda", t("UX/UI design and map building", "ออกแบบ UX/UI และสร้าง map"), ""],
    ],
    credits: [
      t("My four teammates made all the art and animation, and they helped me design the game too.",
        "งานภาพและ animation ทั้งหมดเป็นฝีมือของเพื่อนร่วมทีมทั้งสี่คน ซึ่งช่วยกันออกแบบเกมนี้ด้วย"),
      t("Music by camiidae. Sound effects are third-party clips, not my recordings.",
        "เพลงโดย camiidae ส่วน sound effect เป็นคลิปของผู้อื่น ไม่ได้บันทึกเอง"),
      t("The player controller started from TarodevController by Matthew Spencer (MIT licence) and was extended with swimming, climbing, dashing, charging and the tongue.",
        "Player controller ต่อยอดจาก TarodevController ของ Matthew Spencer (สัญญาอนุญาต MIT) โดยเพิ่มการว่ายน้ำ ปีน dash, charge และ tongue"),
      t("Also used: Game2DWaterKit with my own patches, Feel, DOTween and Cinemachine. Some particle effects are adapted from asset packs.",
        "ใช้ Game2DWaterKit ที่แก้ไขเพิ่มเอง รวมถึง Feel, DOTween และ Cinemachine ส่วน particle บางส่วนดัดแปลงจาก asset pack"),
      t("Claude Code helped me with the programming as an AI assistant.", "ใช้ Claude Code เป็น AI ผู้ช่วยในการเขียนโปรแกรม"),
    ],
  },

  {
    id: "beast-tales",
    title: "Beast Tales",
    big: true,
    color: "#7a4fb5",
    line: t("Run a sanctuary for strange magical animals, where time only moves when you spend it.",
      "ดูแลศูนย์พักพิงสัตว์วิเศษสุดแปลก ที่เวลาจะเดินก็ต่อเมื่อคุณใช้มัน"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    clip: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Systems designer and sole programmer", "ออกแบบระบบ และเป็น programmer คนเดียวของทีม"), Team: "", Time: t("Since September 2026, in development", "ตั้งแต่กันยายน 2026 กำลังพัฒนา"), "Made with": "Unreal Engine 5" },
    owned: [t("Time economy", "ระบบเวลาที่ใช้เป็นทรัพยากร"), t("Animal moods, health and requests", "อารมณ์ สุขภาพ และคำขอของสัตว์"), t("Animal inspection and treatment", "การตรวจและรักษาสัตว์"), t("Inventory and items", "ช่องเก็บของและ item")],
    team: [],
    goal: t("Every action costs time, so the player is always deciding what matters most today.",
      "ทุกการกระทำใช้เวลา ผู้เล่นจึงต้องตัดสินใจตลอดว่าวันนี้อะไรสำคัญที่สุด"),
    loop: [t("Spend time on an action", "ใช้เวลาทำสิ่งหนึ่ง"), t("Animals react", "สัตว์ตอบสนอง"), t("Earn resources", "ได้ทรัพยากร"), t("Grow the sanctuary", "ขยายศูนย์พักพิง")],
    cases: [],
    problems: [],
    credits: [],
  },
  {
    id: "bake-it",
    title: "Bake it!",
    big: true,
    color: "#c17a55",
    line: t("A bakery that gets busier every day. Read the orders, bake fast, and keep people smiling until closing time.",
      "ร้านเบเกอรีที่วุ่นขึ้นทุกวัน อ่าน order อบให้ทัน แล้วทำให้ลูกค้ายิ้มได้จนปิดร้าน"),
    job: t("I designed and built the whole game: systems, code, UI and UX.", "ออกแบบและสร้างเกมนี้คนเดียวทั้งเกม ทั้งระบบ, code, UI และ UX"),
    logo: "logo.webp",
    mascot: "cake.png",
    cover: "cover.jpg",
    clip: "clip-rush.mp4",
    reel: "reel.mp4",
    play: "",
    links: [[t("Play it", "ลองเล่น"), "https://kimsim-kimsoot.itch.io/bake-it"]],
    facts: {
      Role: t("Game design, programming, UI and UX", "ออกแบบเกม, programming, UI และ UX"),
      Team: t("Solo school project", "ทำคนเดียว เป็น project วิชาเรียน"),
      Time: t("August to September 2025, updated July 2026", "สิงหาคมถึงกันยายน 2025 และ update กรกฎาคม 2026"),
      "Made with": "Unity 6, C#, Illustrator",
      "Plays on": t("Computer or phone, right in the browser", "Computer หรือมือถือ เล่นใน browser ได้เลย"),
    },
    owned: [
      t("The design: customers, recipes, prices and a week that gets harder", "ออกแบบเกม: ลูกค้า สูตรขนม ราคา และหนึ่งสัปดาห์ที่ยากขึ้นเรื่อย ๆ"),
      t("All 20 scripts, about 2,900 lines of C#", "Script ทั้งหมด 20 ไฟล์ เป็น C# ราว 2,900 บรรทัด"),
      t("The UI and UX, from the order bubbles to the recipe tooltip", "UI และ UX ตั้งแต่ bubble ของ order ไปจนถึง tooltip บอกสูตร"),
      t("The café layout, and what gets added to it each day", "การจัดร้าน และของที่เพิ่มเข้ามาในแต่ละวัน"),
    ],
    team: [],
    goal: t("", ""),
    loop: [],
    cases: [
      {
        id: "rush",
        name: SKILL.design,
        title: t("Every day has a rush hour", "ทุกวันมีช่วงเร่งด่วน"),
        look: "plain",
        intro: t("The fun is in the moment when four people want cake and you are out of flour. So each day starts calm, gets crowded fast, then slows down before closing.",
          "ความสนุกอยู่ตรงตอนที่ลูกค้าสี่คนอยากได้เค้กพร้อมกันแล้วแป้งดันหมด แต่ละวันจึงเริ่มแบบสบาย ๆ แน่นขึ้นอย่างเร็ว แล้วค่อยผ่อนลงก่อนปิดร้าน"),
        flow: {
          title: t("How one order goes", "หนึ่ง order เป็นอย่างไร"),
          steps: [
            { do: t("A customer walks in with an order", "ลูกค้าเดินเข้ามาพร้อม order") },
            { ask: t("Got the ingredients?", "มีวัตถุดิบไหม?"), no: t("Buy more and wait for the delivery", "สั่งเพิ่ม แล้วรอของมาส่ง") },
            { do: t("Bake it in a free tray slot", "อบในถาดช่องที่ว่าง") },
            { ask: t("Still waiting?", "ลูกค้ายังรออยู่ไหม?"), no: t("They leave, and the money goes with them", "ลูกค้ากลับไป พร้อมกับเงิน") },
            { do: t("Tap their bubble to serve and get paid", "กดที่ bubble เพื่อเสิร์ฟและรับเงิน") },
            { end: t("Reach the day's profit goal", "ทำกำไรให้ถึงเป้าของวัน") },
          ],
          back: t("The next customer is already on the way", "ลูกค้าคนต่อไปกำลังมาแล้ว"),
          note: t("Hit the goal and the next day opens. Miss it and you try the same day again.", "ถึงเป้าก็ได้ไปวันต่อไป ไม่ถึงก็ลองวันเดิมอีกครั้ง"),
        },
        wins: [
          [t("2×", "2 เท่า"), t("Doubled the crowd right after opening", "เพิ่มลูกค้าเป็นสองเท่าหลังเปิดร้านไม่นาน"), t("Customers start coming every 2.5 seconds instead of 5. If there is no room, the next one holds off and tries again, so it gets busy but never jams.",
            "จากที่ลูกค้ามาทุก 5 วินาทีกลายเป็นทุก 2.5 วินาที ถ้าร้านเต็ม คนต่อไปจะรอแล้วลองใหม่ ร้านจึงแน่นแต่ไม่ค้าง")],
          [t("Early", "ก่อน"), t("Let you bake before anyone asks", "อบเผื่อไว้ก่อนได้โดยไม่ต้องรอ order"), t("The quiet minutes are for guessing what people will want and filling the shelf before the crowd arrives.",
            "ช่วงที่ร้านเงียบจึงเป็นเวลาเดาว่าลูกค้าจะอยากได้อะไร แล้วเตรียมขนมไว้ก่อนคนจะแน่น")],
          [t("17 sec", "17 วิ"), t("Made restocking a decision", "ทำให้การ restock เป็นเรื่องที่ต้องคิด"), t("One ingredient takes 4.5 seconds to arrive and fifteen take 17. A big order is faster per item, but you can't order again until it lands.",
            "วัตถุดิบหนึ่งชิ้นใช้เวลา 4.5 วินาที ส่วนสิบห้าชิ้นใช้ 17 วินาที สั่งทีละมาก ๆ จึงคุ้มกว่า แต่ระหว่างรอจะสั่งเพิ่มไม่ได้")],
        ],
        bars: {
          title: t("Seconds between customers", "ลูกค้ามาทุกกี่วินาที"),
          max: 7.5,
          items: [[t("Opening", "เปิดร้าน"), 5], [t("Rush", "ช่วงเร่งด่วน"), 2.5], [t("Midday", "ช่วงกลางวัน"), 4], [t("Closing", "ก่อนปิดร้าน"), 7.5]],
          note: t("A shorter bar means a busier café. The four parts are counted in customers, so Monday's 7 and Friday's 22 follow the same shape.",
            "แถบยิ่งสั้นร้านยิ่งแน่น สี่ช่วงนี้แบ่งตามจำนวนลูกค้า วันจันทร์ที่มี 7 คนกับวันศุกร์ที่มี 22 คนจึงมีจังหวะแบบเดียวกัน"),
        },
      },
      {
        id: "week",
        name: SKILL.design,
        title: t("The café grows with you", "ร้านโตไปพร้อมกับผู้เล่น"),
        look: "mid",
        intro: t("Every day brings a new menu. Every other day brings another table, so there is more café to look after just as you get good at it.",
          "ทุกวันมีเมนูใหม่ และวันเว้นวันจะมีโต๊ะเพิ่ม พอเริ่มเก่งขึ้นก็มีร้านที่ใหญ่ขึ้นให้ดูแล"),
        gallery: [
          ["day-monday.jpg", t("Monday", "วันจันทร์"), t("7 customers, one table, two tray slots. Goal: $160.", "ลูกค้า 7 คน โต๊ะเดียว ถาดสองช่อง เป้า $160")],
          ["day-wednesday.jpg", t("Wednesday", "วันพุธ"), t("14 customers, two tables, three tray slots. Goal: $420.", "ลูกค้า 14 คน สองโต๊ะ ถาดสามช่อง เป้า $420")],
          ["day-friday.jpg", t("Friday", "วันศุกร์"), t("22 customers, three tables, four tray slots. Goal: $1,000.", "ลูกค้า 22 คน สามโต๊ะ ถาดสี่ช่อง เป้า $1,000")],
          ["day-sunset.jpg", t("Closing time", "ใกล้ปิดร้าน"), t("The sky changes as the day goes and the music changes halfway, so you can feel how late it is.", "สีท้องฟ้าเปลี่ยนไปตามเวลา และเพลงเปลี่ยนตอนครึ่งวัน จึงรู้สึกได้ว่าเย็นแค่ไหนแล้ว")],
        ],
      },
      {
        id: "customers",
        name: SKILL.decisions,
        title: t("Six kinds of hungry", "ความหิวหกแบบ"),
        look: "light",
        intro: t("A customer's personality decides how long they wait, how well they pay, and what they do when you run out.",
          "นิสัยของลูกค้าเป็นตัวกำหนดว่าจะรอนานแค่ไหน จ่ายดีแค่ไหน และทำอย่างไรเมื่อของหมด"),
        gallery: [
          ["mood-love.jpg", t("Their favourite", "ของโปรด"), t("They pay 50% more.", "จ่ายเพิ่ม 50%")],
          ["mood-star.jpg", t("Right the first time", "ได้ตามที่สั่งตั้งแต่แรก"), t("They pay 20% more.", "จ่ายเพิ่ม 20%")],
          ["mood-sad.jpg", t("Sold out", "ของหมด"), t("Some pick something else. Some go home.", "บางคนเปลี่ยนไปสั่งอย่างอื่น บางคนกลับบ้าน")],
          ["mood-angry.jpg", t("Picky", "Picky"), t("This one, or nothing. They leave at once.", "ต้องเป็นอันนี้เท่านั้น ไม่มีก็กลับทันที")],
        ],
        wins: [
          ["6", t("Wrote six personalities with their own rules", "สร้างนิสัยลูกค้าหกแบบที่มีกฎของตัวเอง"), t("Cheerful ones wait longer, generous ones tip, and big stomachs order three things instead of two.",
            "Cheerful รอนานกว่าคนอื่น Generous ให้ tip ส่วน Big stomach สั่งสามอย่างแทนที่จะเป็นสอง")],
          ["?", t("Kept the orders a surprise", "ทำให้เดา order ไม่ได้ทั้งหมด"), t("I picked who comes in each day, so the difficulty stays fair. What they order is random, with their favourite always in there when it is on the menu.",
            "ลูกค้าที่จะมาในแต่ละวันถูกเลือกไว้แล้ว ความยากจึงไม่แกว่ง แต่สิ่งที่สั่งเป็นแบบ random โดยมีของโปรดรวมอยู่ด้วยเสมอถ้าวันนั้นมีขาย")],
        ],
        bars: {
          title: t("How many seconds they wait", "รอได้กี่วินาที"),
          max: 19.5,
          items: [[t("Impatient", "Impatient"), 10.5], [t("Neutral", "Neutral"), 15], [t("Cheerful", "Cheerful"), 18], [t("Big stomach", "Big stomach"), 19.5]],
          note: t("Picky and generous customers wait the normal 15. The clock starts again for each thing they order.",
            "Picky และ Generous รอ 15 วินาทีเท่าปกติ และเริ่มนับใหม่ทุกครั้งที่สั่งชิ้นต่อไป"),
        },
      },
      {
        id: "ui",
        name: SKILL.ui,
        title: t("Everything is in the bubble", "ทุกอย่างอยู่ใน bubble"),
        look: "deep",
        wins: [
          [t("3 in 1", "3 ใน 1"), t("Made one bubble the order, the timer and the button", "ให้ bubble เดียวเป็นทั้ง order ตัวจับเวลา และปุ่ม"), t("You see what they want, the edge shows how long they will wait, and you tap the same spot to serve.",
            "เห็นว่าลูกค้าอยากได้อะไร ขอบ bubble บอกว่าจะรออีกนานแค่ไหน แล้วกดตรงนั้นเพื่อเสิร์ฟได้เลย")],
          ["1", t("Kept baking, serving and restocking on one screen", "อบ เสิร์ฟ และ restock ได้ในหน้าจอเดียว"), t("There are no windows to open in the middle of a rush, so your eyes stay on the customers.",
            "ไม่ต้องเปิดหน้าต่างไหนตอนที่ร้านกำลังแน่น จึงมองลูกค้าได้ตลอด")],
          [t("Tap", "แตะ"), t("Made it work on phones too", "เล่นบนมือถือได้ด้วย"), t("Every action is a single tap. Nothing needs a keyboard or a drag, so a finger can do everything a mouse can.",
            "ทุกอย่างทำได้ด้วยการแตะครั้งเดียว ไม่ต้องใช้ keyboard และไม่ต้องลาก นิ้วจึงทำได้ทุกอย่างที่ mouse ทำได้")],
          ["4", t("Gave each feeling its own movement", "ให้แต่ละอารมณ์ขยับไม่เหมือนกัน"), t("Hearts float up, stars shake, anger pulses and broken hearts sink. You can tell how it is going from the corner of your eye.",
            "หัวใจลอยขึ้น ดาวสั่น ความโกรธเต้นเป็นจังหวะ และหัวใจที่แตกจะจมลง แค่เหลือบมองก็รู้ว่าร้านเป็นอย่างไร")],
        ],
        media: [{ file: "still-ui.jpg", caption: t("Friday, with the whole UI on screen. I drew it in Illustrator to look like wood, stitching and baking trays.",
          "วันศุกร์กับ UI ทั้งหมดบนหน้าจอ วาดใน Illustrator ให้ดูเหมือนไม้ รอยเย็บ และถาดอบขนม") }],
      },
      {
        id: "feedback",
        name: SKILL.feedback,
        title: t("Then I watched my friends play", "แล้วก็ได้ดูเพื่อน ๆ เล่น"),
        look: "plain",
        intro: t("The first version had no tutorial. It turns out \"just figure it out\" is not a game design philosophy, so in July 2026 I went back and fixed the parts that confused people.",
          "Version แรกไม่มี tutorial แล้วก็ได้รู้ว่า “เดี๋ยวก็เข้าใจเอง” ไม่ใช่หลักการออกแบบเกม เดือนกรกฎาคม 2026 จึงกลับมาแก้จุดที่ทำให้คนเล่นงง"),
        versus: [
          [t("The first minute", "นาทีแรก"), { file: "first-open.mp4", poster: "first-open.jpg" }, { file: "clip-tutorial.mp4", poster: "still-tutorial.jpg" },
            t("Monday used to start with no explanation. Now there is a Sunday first, where three very patient customers teach you to bake, serve and restock, one thing at a time.",
              "แต่ก่อนเริ่มวันจันทร์เลยโดยไม่อธิบายอะไร ตอนนี้มีวันอาทิตย์มาก่อน ลูกค้าใจเย็นสามคนจะค่อย ๆ สอนอบ เสิร์ฟ และ restock ทีละอย่าง")],
          [t("Tapping too early", "กดเร็วไป"), { file: "first-tap.mp4", poster: "first-tap.jpg" }, { file: "clip-tap.mp4", poster: "still-tap.jpg" },
            t("One wrong tap could lose you a customer. Now the first tap only wiggles the bubble as a warning. You have to tap again to mean it.",
              "แต่ก่อนกดพลาดครั้งเดียวก็เสียลูกค้าได้ ตอนนี้กดครั้งแรก bubble จะแค่สั่นเตือน ต้องกดซ้ำถึงจะนับว่าตั้งใจ")],
          [t("Planning ahead", "วางแผนล่วงหน้า"), { file: "first-stock.mp4", poster: "first-stock.jpg" }, { file: "clip-stock.mp4", poster: "still-stock.jpg" },
            t("You had to remember how much each recipe needs and guess when the delivery would come. Now the menu shows the amounts and the delivery shows its time.",
              "แต่ก่อนต้องจำเองว่าแต่ละสูตรใช้อะไรเท่าไร และต้องเดาว่าของจะมาส่งเมื่อไร ตอนนี้เมนูบอกจำนวน และการส่งของบอกเวลา")],
        ],
      },
      {
        id: "programming",
        name: SKILL.programming,
        title: t("Twenty scripts run the whole café", "Script 20 ไฟล์ดูแลทั้งร้าน"),
        look: "deep",
        wins: [
          ["6", t("Built the whole week from six data files", "สร้างทั้งสัปดาห์จาก data file หกไฟล์"), t("Each day lists its customers, menu, starting stock, trays, tables and goal. One function reads the list and sets up the café, so a new day needs no new code.",
            "แต่ละวันเก็บรายชื่อลูกค้า เมนู ของตั้งต้น ถาด โต๊ะ และเป้ากำไรไว้ function เดียวอ่านแล้วจัดร้านให้ จึงเพิ่มวันใหม่ได้โดยไม่ต้องเขียน code เพิ่ม")],
          ["39", t("Ran 39 customers on one script", "ใช้ script เดียวกับลูกค้า 39 คน"), t("A customer is a small file with a model, a favourite and a personality. The script reads it to decide what they order, how long they wait and how they leave.",
            "ลูกค้าหนึ่งคนคือไฟล์เล็ก ๆ ที่บอก model ของโปรด และนิสัย แล้ว script จะอ่านเพื่อกำหนดว่าจะสั่งอะไร รอนานแค่ไหน และกลับไปแบบไหน")],
        ],
        code: {
          text: `public float GetEstimatedRestockTime(int itemCount)
{
  if (itemCount <= 0) return 0f;

  float speedMultiplier = Mathf.Max(1f - (0.2f * (itemCount - 1)), 0.4f);
  return (restockDelayPerIngredient * itemCount * speedMultiplier) + 2f;
}`,
          caption: t("From StorageManager.cs. This is the rule that makes big orders faster per item. The delivery and the time on screen both use it, so they always agree.",
            "จาก StorageManager.cs นี่คือกฎที่ทำให้สั่งทีละมาก ๆ แล้วคุ้มกว่า ทั้งการส่งของและเวลาบนหน้าจอใช้ function เดียวกัน ตัวเลขจึงตรงกันเสมอ"),
        },
      },
    ],
    problems: [],
    credits: [
      t("3D characters by Kenney. Bakery and café models by KayKit (Kay Lousberg).", "ตัวละคร 3D โดย Kenney ส่วน model ขนมและร้านโดย KayKit (Kay Lousberg)"),
      t("Fonts: Kenney Future Narrow and Riffic Free.", "Font: Kenney Future Narrow และ Riffic Free"),
      t("Also used: DOTween, Quick Outline, Gradient Skybox, and particles from Lana Studio's Hyper Casual FX.",
        "ใช้ DOTween, Quick Outline, Gradient Skybox และ particle จาก Hyper Casual FX ของ Lana Studio"),
    ],
  },
  // SMALL GAMES: no page of their own. They open inside "More games" on the home page.
  // points: [the skill, title, one or two sentences, a picture]
  {
    id: "last-minutes",
    title: "Last Minutes",
    color: "#2340d8",
    line: t("An ordinary office worker tries to survive one hectic day, one very short minigame at a time.",
      "พนักงานบริษัทธรรมดา ๆ คนหนึ่งต้องเอาตัวรอดจากวันสุดวุ่น ผ่าน minigame สั้น ๆ ทีละเกม"),
    logo: "logo.webp",
    cover: "cover.jpg",
    reel: "reel.mp4",
    links: [[t("Play it", "ลองเล่น"), "https://kimsim-kimsoot.itch.io/last-minutes"]],
    facts: { Role: t("Programming and UX design", "เขียนโปรแกรมและออกแบบ UX"), Team: t("Made in 3 days for SU ICT Design Jam 2025", "ทำใน 3 วันที่งาน SU ICT Design Jam 2025"), "Made with": "Unity" },
    points: [
      [SKILL.ui, t("A few words, then go", "บอกสั้น ๆ แล้วเริ่มเลย"),
        t("Each game starts with one short line telling you what to do. You can already see the game behind it, through a hole shaped like his head.",
          "ก่อนเริ่มแต่ละเกมจะมีข้อความสั้น ๆ บรรทัดเดียวบอกว่าต้องทำอะไร และมองเห็นเกมที่รออยู่ผ่านช่องรูปหัวของตัวละคร"), "card.jpg"],
      [SKILL.ui, t("You only need the mouse", "ใช้แค่ mouse ก็เล่นได้"),
        t("Every game is about fast reactions, so I kept them all to the mouse. Click the notes, drag the coins, hold to keep the motorbike up. A mistake costs you seconds, not the round.",
          "ทุกเกมต้องตอบสนองให้ไว เลยออกแบบให้ใช้แค่ mouse ทั้งหมด กดโน้ต ลากเหรียญ หรือกดค้างไม่ให้มอไซค์ล้ม ถ้าพลาดก็แค่เสียเวลาไม่กี่วินาที ยังไม่แพ้"), "keyboard.jpg"],
      [SKILL.programming, t("Six minigames on one base", "Minigame 6 เกมบนระบบฐานเดียว"),
        t("Coins, the bus, the keyboard, the printer, the motorbike and the mosquitoes all share one start, timer, win and lose. Every win makes the next ones harder.",
          "เกมเหรียญ รถเมล์ keyboard เครื่องพิมพ์ มอไซค์ และยุง ใช้ระบบเริ่ม จับเวลา ชนะ และแพ้ชุดเดียวกัน ยิ่งชนะ เกมถัดไปยิ่งยาก"), "stickers.webp"],
    ],
    credits: [t("Art by my teammates in ข้าวคั่ว นัวไก่ สาขา2. Music by Context Sensitive and Tallbeard Studios.",
      "ภาพโดยเพื่อนร่วมทีม ข้าวคั่ว นัวไก่ สาขา2 เพลงโดย Context Sensitive และ Tallbeard Studios")],
  },
  {
    id: "sled-it",
    title: "Sled it!",
    color: "#2d62a8",
    line: t("Ride a sled down the mountain, eat the cookies and stay ahead of the avalanche.",
      "นั่งเลื่อนลงจากภูเขา เก็บ cookie กิน แล้วหนีหิมะถล่มให้ทัน"),
    cover: "cover.jpg",
    reel: "reel.mp4",
    links: [[t("Play it", "ลองเล่น"), "https://kimsim-kimsoot.itch.io/sled-it"]],
    facts: { Role: t("Game design and programming", "ออกแบบเกมและเขียนโปรแกรม"), Team: t("Solo", "ทำคนเดียว"), Time: t("August to September 2025", "สิงหาคมถึงกันยายน 2025"), "Made with": "Unity 6" },
    points: [
      [SKILL.design, t("The avalanche never gives up", "หิมะถล่มไม่เคยยอมแพ้"),
        t("Get more than 35 metres ahead and it speeds up to catch you. The chase music fades in as it gets close, so you hear it before you see it.",
          "ถ้าทิ้งห่างเกิน 35 เมตร มันจะเร่งขึ้นมาตามให้ทัน และเพลงไล่ล่าจะค่อย ๆ ดังขึ้นเมื่อเข้าใกล้ คุณจึงได้ยินก่อนจะมองเห็น"), "peak.jpg"],
      [SKILL.programming, t("A new mountain every run", "ภูเขาไม่ซ้ำกันทุกรอบ"),
        t("Each run joins 100 pieces of slope, picked from 16 I built by hand. A piece you just passed is less likely to come up again, and some hold a gift that turns you into a cookie magnet.",
          "แต่ละรอบต่อทางลาด 100 ชิ้น สุ่มจาก 16 แบบที่สร้างเอง ชิ้นที่เพิ่งผ่านไปจะมีโอกาสออกซ้ำน้อยลง บางชิ้นมีของขวัญที่เปลี่ยนคุณเป็นแม่เหล็กดูด cookie"), "gift.jpg"],
      [SKILL.design, t("Trees are there to stop you", "ต้นไม้มีไว้หยุดคุณ"),
        t("Hit one and it throws you back while the avalanche keeps coming. Flip off a ramp for 3 safe seconds, or turn into a reindeer and smash straight through.",
          "ชนแล้วจะกระเด็นถอยหลัง ขณะที่หิมะถล่มยังไล่มาไม่หยุด ตีลังกาจากเนินเพื่อปลอดภัย 3 วินาที หรือแปลงร่างเป็น reindeer แล้วพุ่งทะลุต้นไม้ไปเลย"), "reindeer.jpg"],
    ],
    credits: [t("3D models by Kenney.", "Model 3D โดย Kenney")],
  },
  {
    id: "steer-up",
    title: "Steer Up",
    color: "#4a5568",
    line: t("Enemies that chase, wander and dodge using steering behaviours.",
      "ศัตรูที่ไล่ล่า เดินเตร่ และหลบหลีกด้วย steering behaviour"),
    cover: "",
    reel: "",
    links: [],
    facts: { Role: t("Programmer", "Programmer"), Team: "", Time: t("March 2026", "มีนาคม 2026"), "Made with": "Unity 6" },
    points: [
      [SKILL.programming, t("Seek, arrive, pursue, wander and obstacle avoidance", "Seek, arrive, pursue, wander และการหลบสิ่งกีดขวาง"), t("", ""), ""],
      [SKILL.programming, t("A boss that uses them", "Boss ที่ใช้พฤติกรรมเหล่านี้"), t("", ""), ""],
    ],
    credits: [],
  },
  {
    id: "fight-the-depths",
    title: "Fight The Depths",
    color: "#1f5f63",
    line: t("A Roblox dungeon crawler with generated caves and weapon building. No longer in development.",
      "เกมตะลุย dungeon บน Roblox ที่สุ่มสร้างถ้ำและประกอบอาวุธเองได้ หยุดพัฒนาแล้ว"),
    cover: "",
    reel: "",
    links: [],
    facts: { Role: t("Designer and programmer", "ออกแบบและเขียนโปรแกรม"), Team: "", Time: t("2024 to 2025", "2024 ถึง 2025"), "Made with": "Roblox" },
    points: [
      [SKILL.programming, t("World generation", "การสุ่มสร้างโลก"), t("", ""), ""],
      [SKILL.design, t("Weapons, stats and upgrades", "อาวุธ ค่า stat และการ upgrade"), t("", ""), ""],
      [SKILL.design, t("Brewing and tinkering stations", "โต๊ะปรุงยาและโต๊ะประดิษฐ์"), t("", ""), ""],
      [SKILL.programming, t("Enemy action system", "ระบบ action ของศัตรู"), t("", ""), ""],
    ],
    credits: [],
  },

  // NEW GAME: copy from the next { to the matching }, and paste it above this line.
  // It stays hidden from visitors until you give it a cover picture.
  // For a small game, copy one from SMALL GAMES instead.
  {
    id: "template",        // short name, small letters, no spaces. Make a folder media/<id>/ with the same name
    title: "Game name",
    big: true,             // true = large row on the home page and its own page
    color: "#3f8f63",      // the page builds all its colours from this one
    line: t("", ""),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    clip: "",
    reel: "",
    play: "",              // a link to a web build, or the whole itch.io embed code between backticks ` `
    links: [],             // [[t("Play the demo", ""), "https://you.itch.io/game"]]
    // award: { title: "", event: "", text: t("", ""), image: "", link: "", linkText: "" },
    facts: { Role: t("", ""), Team: t("", ""), Time: t("", ""), "Made with": "" },
    owned: [],             // [t("First thing", ""), t("Second thing", "")]
    team: [],
    goal: t("", ""),
    loop: [],              // [t("Explore", ""), t("Fight", "")]
    cases: [
      // {
      //   id: "programming", name: SKILL.programming, title: t("The idea in five or six words", ""),
      //   look: "deep",     // the background: "deep", "light", "mid" or "plain"
      //   wins: [
      //     ["9", t("What you did and what it changed", ""), t("How you did it, in one or two sentences.", "")],
      //   ],
      //   media: [{ file: "clip.mp4", poster: "still.jpg", caption: t("What we are looking at.", "") }],
      //
      //   Extra parts, use only the ones you need. Fribbles has an example of each.
      //   intro: t("One or two sentences under the title.", ""),
      //   gallery: [["still.jpg", t("Name", ""), t("What it does.", "")]],
      //   flow: { title, steps: [{ do: … }, { ask: …, no: … }, { end: … }], back: … },      a flow chart
      //   changes: { head: [t("Before", ""), t("After", "")], rows: [[what, before, after]] },
      //   versus: [[title, { file: "old.mp4" }, { file: "new.mp4" }, text]],                 first version and now
      //   links: [[t("Play it", ""), "https://..."]],
      // },
    ],
    problems: [],          // [[t("What went wrong", ""), t("Why it happened and what you changed.", "")]]
    people: [],            // [["Their name", t("What they did", ""), "https://their-portfolio"]]
    credits: [],
  },
];
