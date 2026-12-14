// EVERYTHING ON THE SITE COMES FROM THIS FILE.
// Leave a field "" or [] and visitors don't see it. You see a dashed box telling you what to put there.
// Pictures and videos go in media/<the game's id>/ and you only write the file name here.
//
// Two languages: write t("English", "ไทย"). Leave the Thai "" and Thai readers see the English.
// Names and file names that are the same in both stay plain, like "Unity 6".

const t = (en, th) => ({ en, th });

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
      link: "",
      linkText: t("See the results", "ดูผลรางวัล"),
    },
    facts: {
      Role: t("Programmer, technical artist, sound, systems design",
        "Programmer, technical artist, เสียง และออกแบบระบบ"),
      Team: t("Five students", "นักศึกษาห้าคน"),
      Time: t("February to November 2026, in development", "กุมภาพันธ์ถึงพฤศจิกายน 2026 กำลังพัฒนา"),
      "Made with": "Unity 6, C#, URP 2D, Shader Graph, HLSL",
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
      t("The theme and feel of the game, from my co game designer", "Theme และ feel ของเกม โดย co game designer"),
      t("Character design and animation", "ออกแบบตัวละครและ animation"),
      t("Environment art, level design and most of the map building", "งานภาพฉาก ออกแบบด่าน และสร้าง map ส่วนใหญ่"),
      t("Interface art, story comic and end credits", "งานภาพ UI, comic เล่าเรื่อง และ end credits"),
    ],
    goal: t("", ""),
    loop: [],
    cases: [
      {
        id: "design",
        name: t("Game design", "ออกแบบเกม"),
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
        name: t("Tutorial", "Tutorial"),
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
        name: t("Boss", "Boss"),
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
        name: t("Feedback", "Feedback"),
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
        name: t("First version", "Version แรก"),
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
        name: t("Programming", "เขียนโปรแกรม"),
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
        name: t("Tech art and sound", "Technical art และเสียง"),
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
      ["Rungratsamee Faengchai", t("Co game designer (theme and feel), UX/UI design", "Co game designer (theme และ feel) ออกแบบ UX/UI"), ""],
      ["Nattaya Sriwattanapong", t("Character design and animation", "ออกแบบตัวละครและ animation"), ""],
      ["Keerati Koonprayoonsawad", t("Environment art and level design", "งานภาพฉากและออกแบบด่าน"), ""],
      ["Peerapat Keatisuda", t("UX/UI design and map building", "ออกแบบ UX/UI และสร้าง map"), ""],
    ],
    credits: [
      t("My four teammates made all the art and animation, and they helped me design the game too. Its theme and feel come mostly from my co game designer.",
        "งานภาพและ animation ทั้งหมดเป็นฝีมือของเพื่อนร่วมทีมทั้งสี่คน ซึ่งช่วยกันออกแบบเกมนี้ด้วย ส่วน theme และ feel ของเกมมาจาก co game designer เป็นหลัก"),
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
    color: "#d9772b",
    line: t("A bakery management game: read the order, bake it, survive the day.",
      "เกมบริหารร้านเบเกอรี อ่าน order อบขนม แล้วเอาตัวรอดให้ครบวัน"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    clip: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Solo designer and programmer", "ออกแบบและเขียนโปรแกรมคนเดียว"), Team: t("Solo", "ทำคนเดียว"), Time: t("August to September 2025", "สิงหาคมถึงกันยายน 2025"), "Made with": "Unity 6" },
    owned: [t("Customers, seating and orders", "ลูกค้า ที่นั่ง และ order"), t("Recipes, cooking and ingredient storage", "สูตร การทำขนม และการเก็บวัตถุดิบ"), t("Day progression", "ความคืบหน้าในแต่ละวัน"), t("A tutorial for first-time players", "Tutorial สำหรับผู้เล่นใหม่")],
    team: [],
    goal: t("", ""),
    loop: [],
    cases: [],
    problems: [],
    credits: [],
  },
  {
    id: "last-minutes",
    title: "Last Minutes",
    color: "#b8324a",
    line: t("A pile of quick minigames, made for a game jam.", "รวม minigame สั้น ๆ ที่ทำขึ้นในงาน game jam"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Programmer", "Programmer"), Team: "", Time: t("December 2025, 3 days", "ธันวาคม 2025 ใช้เวลา 3 วัน"), "Made with": "Unity" },
    owned: [t("Rhythm, balancing, coin-catching, drag-and-drop and other minigames on one shared base",
      "Minigame จับจังหวะ ทรงตัว รับเหรียญ ลากวาง และอื่น ๆ บนระบบฐานเดียวกัน")],
    team: [],
    cases: [],
    problems: [],
    credits: [],
  },
  {
    id: "oh-sled-it",
    title: "Oh Sled It!",
    color: "#2b7fb8",
    line: t("A small sledding game with a slope that builds itself as you go.",
      "เกมเลื่อนหิมะเล็ก ๆ ที่ทางลาดสร้างตัวเองไปเรื่อย ๆ ระหว่างเล่น"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Solo designer and programmer", "ออกแบบและเขียนโปรแกรมคนเดียว"), Team: t("Solo", "ทำคนเดียว"), Time: t("August to September 2025", "สิงหาคมถึงกันยายน 2025"), "Made with": "Unity 6" },
    owned: [t("Slope spawned in chunks", "ทางลาดที่สร้างขึ้นทีละช่วง"), t("Obstacles and collectables", "สิ่งกีดขวางและของสะสม")],
    team: [],
    cases: [],
    problems: [],
    credits: [],
  },
  {
    id: "steer-up",
    title: "Steer Up",
    color: "#4a5568",
    line: t("Enemies that chase, wander and dodge using steering behaviours.",
      "ศัตรูที่ไล่ล่า เดินเตร่ และหลบหลีกด้วย steering behaviour"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Programmer", "Programmer"), Team: "", Time: t("March 2026", "มีนาคม 2026"), "Made with": "Unity 6" },
    owned: [t("Seek, arrive, pursue, wander and obstacle avoidance",
      "Seek, arrive, pursue, wander และการหลบสิ่งกีดขวาง"), t("A boss that uses them", "Boss ที่ใช้พฤติกรรมเหล่านี้")],
    team: [],
    cases: [],
    problems: [],
    credits: [],
  },
  {
    id: "fight-the-depths",
    title: "Fight The Depths",
    color: "#1f5f63",
    line: t("A Roblox dungeon crawler with generated caves and weapon building. No longer in development.",
      "เกมตะลุย dungeon บน Roblox ที่สุ่มสร้างถ้ำและประกอบอาวุธเองได้ หยุดพัฒนาแล้ว"),
    job: t("", ""),
    logo: "",
    mascot: "",
    cover: "",
    reel: "",
    play: "",
    links: [],
    facts: { Role: t("Designer and programmer", "ออกแบบและเขียนโปรแกรม"), Team: "", Time: t("2024 to 2025", "2024 ถึง 2025"), "Made with": "Roblox" },
    owned: [t("World generation", "การสุ่มสร้างโลก"), t("Weapons, stats and upgrades", "อาวุธ ค่า stat และการ upgrade"), t("Brewing and tinkering stations", "โต๊ะปรุงยาและโต๊ะประดิษฐ์"), t("Enemy action system", "ระบบ action ของศัตรู")],
    team: [],
    cases: [],
    problems: [],
    credits: [],
  },

  // NEW GAME: copy from the next { to the matching }, and paste it above this line.
  // It stays hidden from visitors until you give it a cover picture.
  {
    id: "template",        // short name, small letters, no spaces. Make a folder media/<id>/ with the same name
    title: "Game name",
    big: true,             // true = large row on the home page, false = small card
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
      //   id: "programming", name: t("Programming", ""), title: t("The idea in five or six words", ""),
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
