// posts-batch-2026-12-21.js — weekly routine, Monday 21 Dec 2026.
// 5 Instagram drafts. Rotation started at Karimu Transformed Volunteers
// (next=2): Transformed Volunteers, Shorts & Reels, Institutional & Special
// Dates (New Year, Jan 1, falls in the next 14 days), Newsletter & Channel Push
// (skipped: w261214-3 ran on 2026-12-14, within 3 weeks → Impact Stories),
// Karimu Impact Stories.
// English (primary) + Portuguese, in the Karimu templates, each also on
// Facebook, LinkedIn and YouTube in its own format (PLATFORM_VERSIONS below).
//
// New report this week: the 2026 End of the Year Newsletter (Dec 2026,
// [NL Dec-26]). knowledge/07-impact-facts.md was updated first: $1,392,418.65
// raised in 2026 and extreme poverty by ward (Dabil 47.5% · Arri 15% ·
// Ayalagaya 4.9%). Every other figure is unchanged, with its source tag in
// `notes`. Photos: 4 added to the library this run (Karimu: Pictures, newest
// folder), plus 7 already in it. All posts start as Pending.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const L = "images/library/";
  const PH = {
    tsaayoHostels: L + "16v6tyDKeP.jpg", // Boys' and girls' hostels, Tsaayo Secondary (Arri), 17 Dec 2026
    tsaayoGirls: L + "1ZYZIHs94Y.jpg",   // Girls' hostel, Tsaayo Secondary (Arri), 17 Dec 2026
    tsaayoDorm: L + "1WPj_u754i.jpg",    // Boys' hostel dormitory, Tsaayo Secondary (Arri), 17 Dec 2026
    grads: L + "1D7K9-2qCo.jpg",         // Women entrepreneurship graduates, Ayalagaya, 6 Nov 2026
    ayaClass: L + "1KDDwQhyrI.jpg",      // Ayalagaya high school classroom, 22 Sep 2026
    arriTrench: L + "1C6TfrnIgb.jpg",    // Arri residents laying pipe in the trench, 6 Aug 2026
    dabilSurvey: L + "105VTsbvzO.jpg",   // Dabil door-to-door survey, 2026
    family: L + "1G_zQVHXFG.jpg",        // Family Trip group photo, Dabil, 16 Jul 2026
    dental: L + "1meb3BiOI6.jpg",        // Toothbrushing lesson, Dareda Kati Primary (Ayalagaya), 28 Sep 2026
  };

  function post(o) {
    return Object.assign({
      channels: ["Instagram"], style: "karimu", language: "en-US", link: "n/a — Link in bio",
      images: [], flagged: false, batch: "2026-12-21",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    // ================================================= Karimu Transformed Volunteers
    post({
      id: "w261221-1", pillar: "Karimu Transformed Volunteers", format: "Single Image", kformat: "single", size: "feed", flagged: true,
      title: "Family Trip: One Family Has Come Three Times", funnelStage: "Attract / Act", persona: "Adventure Philanthropist", program: "Volunteer trips — Family Trip",
      copy: `One family has now come three times. 🌍

In July 2026, four families joined Karimu's third Family Trip. Their kids partnered with Tanzanian students on a physics build: a working hydraulic arm. Families harvested maize, made bricks, cooked chapati and milked cows, and parents met local entrepreneurs, teachers and health workers.

You don't leave the same. That's why people come back.

Spots for the 2027 trips are still open. Learn more through the link in bio.`,
      cta: "Learn more about the 2027 trips (link in bio)",
      hashtags: ["#Karimu", "#Tanzania", "#FamilyTravel", "#Volunteer", "#CommunityLed", "#TransformedVolunteers", "#Asante"],
      visual: "Single image 4:5, photo-headline: the Family Trip group with community members in Dabil, July 2026; headline 'One family has come three times.'",
      assets: "Library photo: '2026-07-16-familytrip.Dabil (group photo)' (Drive > Karimu: Pictures). Make sure the bio link points to the 2027 trip pre-registration form.",
      altText: "A group of visiting families, parents and children, stands smiling with Tanzanian community members in front of thatched huts in Dabil, Tanzania.",
      notes: "Figures: third Family Trip, 14–21 July 2026, 4 families; children partnered with Tanzanian students on a physics build (a working hydraulic arm); families harvested maize, made bricks, cooked chapati and milked cows; parents met entrepreneurs, teachers, medical professionals and community leaders; one family has now come three times [NL Jul-26]. 2027 trips: spots still open [NL Jul-26]. ⚠ No 2027 trip dates are given because both departure dates are still open in 07-impact-facts.md (Marianne Kent-Stoll to confirm). ⚠ Children and adults are recognizable: confirm consent from the families and the community members before publishing. No one is named, and the post does not say which family came three times.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Family Trip", badgeIcon: "people", eyebrow: "Karimu volunteers", title: "One family has come three times.", highlight: "three times.", subtitle: "Four families, one week in Tanzania, July 2026. 2027 spots still open.", photoFile: PH.family, photoPosition: "center 35%" }],
      pt: {
        title: "Viagem em Família: uma família já veio três vezes",
        copy: `Uma família já veio três vezes. 🌍

Em julho de 2026, quatro famílias participaram da terceira Viagem em Família da Karimu. As crianças se juntaram a alunos tanzanianos num projeto de física: um braço hidráulico que funciona. As famílias colheram milho, fizeram tijolos, cozinharam chapati e ordenharam vacas, e os pais conheceram empreendedores, professores e profissionais de saúde locais.

Ninguém volta igual. Por isso as pessoas voltam.

Ainda há vagas para as viagens de 2027. Saiba mais pelo link na bio.`,
        cta: "Saiba mais sobre as viagens de 2027 (link na bio)",
        hashtags: ["#Karimu", "#Tanzânia", "#ViagemEmFamília", "#Voluntariado", "#ComunidadeLidera", "#Asante"],
        altText: "Um grupo de famílias visitantes, pais e crianças, sorri ao lado de moradores tanzanianos diante de casas de palha em Dabil, na Tanzânia.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Viagem em Família", badgeIcon: "people", eyebrow: "Voluntários Karimu", title: "Uma família já veio três vezes.", highlight: "três vezes.", subtitle: "Quatro famílias, uma semana na Tanzânia, julho de 2026. Ainda há vagas para 2027.", photoFile: PH.family, photoPosition: "center 35%" }],
      },
    }),

    // ================================================= Shorts & Reels
    post({
      id: "w261221-2", pillar: "Shorts & Reels", format: "Reel", kformat: "reel-cover", size: "story", flagged: true,
      title: "Reel: Brush. Rinse. Smile.", funnelStage: "Attract", persona: "Global Citizen, Adventure Philanthropist", program: "Health — oral hygiene (volunteer trip)",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🪥

In September, Karimu volunteers gave oral hygiene lessons in all 18 primary schools, and every third-grade student had a dental check.

Brush, rinse, smile: one lesson, school by school.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#OralHealth", "#Volunteer", "#CommunityLed", "#Reels"],
      visual: "Reel cover 9:16, reel-cover layout: a volunteer dentist leads a toothbrushing lesson in a full classroom; hook 'Brush. Rinse. Smile.' inside the 4:5 grid crop. The Reel itself is this week's v261221-reel (built, see posts-videos-2026-12-21.js).",
      assets: "Cover: library photo of the toothbrushing lesson at Dareda Kati Primary (Ayalagaya), 28 Sep 2026. Reel video: v261221-reel (Drive > Content Studio – Reels e Shorts, reel-2026-12-21-en/pt.mp4).",
      altText: "A volunteer in a white coat leads a toothbrushing lesson for a classroom of students in blue uniforms, each holding a toothbrush, at a primary school in Tanzania.",
      notes: "Figures: Brazilian volunteer group, September 2026 (about 40 volunteers): oral hygiene lessons in all 18 primary schools; dental checks for every third-grade student (WHO CPI metrics) [NL Oct-26]. The cover photo is from Dareda Kati Primary (Ayalagaya); the copy does not tie the 18 schools to that school. ⚠ Children are recognizable and the volunteer dentist is not named: confirm consent (school) and that the volunteer agrees to appear.",
      slides: [{ layout: "reel-cover", theme: "navy", title: "Brush. Rinse. Smile.", highlight: "Smile.", subtitle: "Oral hygiene lessons in all 18 primary schools.", photoFile: PH.dental, photoPosition: "22% 45%" }],
      pt: {
        title: "Reel: escove, enxágue, sorria",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🪥

Em setembro, voluntários da Karimu deram aulas de higiene bucal nas 18 escolas primárias, e todo aluno do 3º ano passou por um exame dental.

Escove, enxágue, sorria: uma aula, escola por escola.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#SaúdeBucal", "#Voluntariado", "#ComunidadeLidera", "#Reels"],
        altText: "Uma voluntária de jaleco branco conduz uma aula de escovação para uma turma de alunos de uniforme azul, cada um com uma escova de dentes, numa escola primária da Tanzânia.",
        slides: [{ layout: "reel-cover", theme: "navy", title: "Escove. Enxágue. Sorria.", highlight: "Sorria.", subtitle: "Aulas de higiene bucal nas 18 escolas primárias.", photoFile: PH.dental, photoPosition: "22% 45%" }],
      },
    }),

    // ================================================= Institutional & Special Dates (New Year)
    post({
      id: "w261221-3", pillar: "Institutional & Special Dates", format: "Carousel", kformat: "carousel", size: "feed",
      title: "New Year: Three Wards, One Direction", funnelStage: "Trust", persona: "Compassionate Contributor, Philanthropic Investor", program: "Institutional — New Year / year-end results",
      copy: `47.5%. 15%. 4.9%. 📉

That is extreme poverty in the three wards where Karimu works, from the newest to the oldest: Dabil, where the work has just begun; Arri, halfway through; Ayalagaya, where extreme poverty has been eliminated.

In 2026 you helped raise $1,392,418.65. It will complete projects in all three wards and begin bringing clean water to Dabil.

Thank you. Happy New Year! Watch the 2026 highlights through the link in bio.`,
      cta: "Watch the 2026 highlight video (link in bio)",
      hashtags: ["#Karimu", "#Tanzania", "#EndExtremePoverty", "#CommunityLed", "#HappyNewYear", "#ImpactStories", "#Manyara", "#Asante"],
      visual: "Carousel 4:5, 5 slides: cover (Ayalagaya high school classroom) → phases card: the three wards' extreme poverty rates → photo-text: thank you, $1,392,418.65 → numbered: 2027 next steps → CTA: watch the highlight video / follow.",
      assets: "Library photos: Ayalagaya high school classroom, 22 Sep 2026; Arri residents laying pipe in the trench, 6 Aug 2026; Dabil door-to-door survey, 2026. Bio link: the 2026 End-of-Year Highlight Video, https://youtu.be/mEPvgOiVoyc.",
      altText: "Carousel: students in an Ayalagaya high school classroom; three coloured cards with extreme poverty by ward (Dabil 47.5%, Arri 15%, Ayalagaya 4.9%); residents laying water pipe in Arri; the 2027 next steps; follow and watch.",
      notes: "NEW figures [NL Dec-26] (2026 End of the Year Newsletter): extreme poverty Dabil 47.5% (just begun), Arri 15% (halfway through the trajectory), Ayalagaya 4.9% (extreme poverty eliminated); $1,392,418.65 raised in 2026, to complete projects across all three wards and begin bringing clean water to Dabil. Supporting figures: Dabil baseline survey, 3,673 households [NL Jul-26]; Arri expansion, almost fivefold more water into the system [NL Oct-26]; Ayalagaya programs run without Karimu's involvement [NL Jul-26]. 2027 focus areas [NL Oct-26]: Dabil clean water first phase (intakes, sedimentation tank(s), distribution tanks); better classrooms for Arri primary schools; income, entrepreneurship and savings groups; a new dispensary in Dohom. Dollar amounts of the focus areas are left out on purpose (this is not a fundraising post). Never shorten $1,392,418.65 to '$1.39M'. Special date: New Year (Jan) — 'progress letter from leadership' angle, told without any invented quote. Publish 30 Dec – 1 Jan.",
      slides: [
        { layout: "cover", badge: "Happy New Year", eyebrow: "2026 → 2027", title: "Three wards. One direction.", highlight: "One direction.", subtitle: "Where the communities stand as 2027 begins.", photoFile: PH.ayaClass, photoPosition: "center 45%" },
        { layout: "phases", theme: "white", eyebrow: "Extreme poverty, by ward", title: "47.5%. 15%. 4.9%.", highlight: "4.9%.", phases: [
          { kicker: "Dabil · just begun", name: "47.5%", text: "Baseline survey of 3,673 households done in 2026." },
          { kicker: "Arri · halfway", name: "15%", text: "Almost fivefold more water into the system." },
          { kicker: "Ayalagaya · eliminated", name: "4.9%", text: "Programs now run without Karimu's involvement." },
        ], footer: "Source: Karimu end-of-year newsletter, December 2026." },
        { layout: "photo-text", theme: "blue", eyebrow: "Thank you", title: "A record year. Built together.", highlight: "Built together.", body: "In 2026 you helped raise **$1,392,418.65**. It will complete projects in all three wards and begin bringing clean water to Dabil.", photoFile: PH.arriTrench, photoPosition: "center 40%" },
        { layout: "numbered", theme: "white", eyebrow: "2027 focus areas", title: "What comes next.", highlight: "comes next.", items: [
          { title: "Clean water for Dabil", text: "First phase: intakes, sedimentation and distribution tanks." },
          { title: "Classrooms for Arri", text: "Better classrooms for Arri's primary schools." },
          { title: "Income and savings", text: "Entrepreneurship and savings groups keep growing." },
          { title: "A dispensary in Dohom", text: "A new dispensary for basic health care." },
        ] },
        { layout: "cta", theme: "navy", eyebrow: "Happy New Year", title: "See the year. Follow 2027.", highlight: "Follow 2027.", photoFile: PH.dabilSurvey, photoPosition: "center 40%", actions: [
          { icon: "tap", title: "Watch", text: "The 2026 highlight video. Link in bio." },
          { icon: "heart", title: "Follow Karimu", text: "See Dabil, Arri and Ayalagaya in 2027." },
          { icon: "share", title: "Share", text: "Send this to someone who believes poverty can end." },
        ] },
      ],
      pt: {
        title: "Ano Novo: três distritos, uma direção",
        copy: `47,5%. 15%. 4,9%. 📉

Essa é a pobreza extrema nos três distritos onde a Karimu trabalha, do mais novo ao mais antigo: Dabil, onde o trabalho acabou de começar; Arri, na metade do caminho; Ayalagaya, onde a pobreza extrema foi eliminada.

Em 2026, você ajudou a arrecadar US$ 1.392.418,65. Esse valor vai concluir projetos nos três distritos e começar a levar água limpa a Dabil.

Obrigado. Feliz Ano Novo! Assista aos destaques de 2026 pelo link na bio.`,
        cta: "Assista ao vídeo de destaques de 2026 (link na bio)",
        hashtags: ["#Karimu", "#Tanzânia", "#FimDaPobrezaExtrema", "#ComunidadeLidera", "#FelizAnoNovo", "#HistóriasDeImpacto", "#Asante"],
        altText: "Carrossel: alunos numa sala do ensino médio de Ayalagaya; três cartões coloridos com a pobreza extrema por distrito (Dabil 47,5%, Arri 15%, Ayalagaya 4,9%); moradores instalando cano de água em Arri; os próximos passos de 2027; siga e assista.",
        slides: [
          { layout: "cover", badge: "Feliz Ano Novo", eyebrow: "2026 → 2027", title: "Três distritos. Uma direção.", highlight: "Uma direção.", subtitle: "Onde as comunidades estão no começo de 2027.", photoFile: PH.ayaClass, photoPosition: "center 45%" },
          { layout: "phases", theme: "white", eyebrow: "Pobreza extrema, por distrito", title: "47,5%. 15%. 4,9%.", highlight: "4,9%.", phases: [
            { kicker: "Dabil · recém-começado", name: "47,5%", text: "Pesquisa de base com 3.673 famílias feita em 2026." },
            { kicker: "Arri · na metade", name: "15%", text: "Quase cinco vezes mais água entrando no sistema." },
            { kicker: "Ayalagaya · eliminada", name: "4,9%", text: "Os programas já funcionam sem a participação da Karimu." },
          ], footer: "Fonte: newsletter de fim de ano da Karimu, dezembro de 2026." },
          { layout: "photo-text", theme: "blue", eyebrow: "Obrigado", title: "Um ano recorde. Feito juntos.", highlight: "Feito juntos.", body: "Em 2026, você ajudou a arrecadar **US$ 1.392.418,65**. Esse valor vai concluir projetos nos três distritos e começar a levar água limpa a Dabil.", photoFile: PH.arriTrench, photoPosition: "center 40%" },
          { layout: "numbered", theme: "white", eyebrow: "Prioridades de 2027", title: "O que vem agora.", highlight: "vem agora.", items: [
            { title: "Água limpa para Dabil", text: "Primeira fase: captações, sedimentação e tanques de distribuição." },
            { title: "Salas de aula em Arri", text: "Salas melhores para as escolas primárias de Arri." },
            { title: "Renda e poupança", text: "Empreendedorismo e grupos de poupança continuam crescendo." },
            { title: "Um dispensário em Dohom", text: "Um novo dispensário para atendimento básico." },
          ] },
          { layout: "cta", theme: "navy", eyebrow: "Feliz Ano Novo", title: "Veja o ano. Acompanhe 2027.", highlight: "Acompanhe 2027.", photoFile: PH.dabilSurvey, photoPosition: "center 40%", actions: [
            { icon: "tap", title: "Assista", text: "O vídeo de destaques de 2026. Link na bio." },
            { icon: "heart", title: "Siga a Karimu", text: "Acompanhe Dabil, Arri e Ayalagaya em 2027." },
            { icon: "share", title: "Compartilhe", text: "Mande para quem acredita que a pobreza pode acabar." },
          ] },
        ],
      },
    }),

    // ================================================= Karimu Impact Stories
    post({
      id: "w261221-4", pillar: "Karimu Impact Stories", format: "Carousel", kformat: "carousel", size: "feed", flagged: true,
      title: "Tsaayo Secondary: New Hostels in Arri", funnelStage: "Trust", persona: "Compassionate Contributor, Global Citizen", program: "Education — Tsaayo Secondary hostels",
      copy: `New hostels at Tsaayo Secondary. 🏫

These are the new boys' and girls' hostels at Tsaayo Secondary School in Arri, photographed on December 17: painted, roofed, lights on, lockers in.

Why hostels? Karimu is building secondary capacity first, because more students are expected to move on to secondary school after the end-of-primary national exam ends in 2028. At Tsaayo, new classrooms come next.

In Arri, 3.34% of students drop out each year. In Ayalagaya, further along, it's 1.39%.

Follow along as the classrooms start.`,
      cta: "Follow along",
      hashtags: ["#Karimu", "#Tanzania", "#Education", "#Arri", "#SecondarySchool", "#CommunityLed", "#ImpactStories"],
      visual: "Carousel 4:5, 4 slides: cover (both hostels with the water tank stand) → photo-text: inside the boys' dormitory → data card: why secondary, why now → CTA with the girls' hostel.",
      assets: "New library photos (Drive > Karimu: Pictures, newest folder, 17 Dec 2026): boys' and girls' hostels; girls' hostel; boys' hostel dormitory. More from the same set on the Drive (corridor, closets, bathrooms, washing areas), and videos of the district commissioner's visit to the hostels on 7 Dec 2026 (15–420 MB, too big for the connector).",
      altText: "Two long orange buildings with blue-grey roofs and black water tanks on a stand between them: the new hostels at Tsaayo Secondary School, Arri, Tanzania. Next slides: a dormitory room with lockers and lights on, and the girls' hostel.",
      notes: "Hostels for Tsaayo Secondary are part of Arri's education construction plan [NL Jul-26]; Tsaayo Secondary's new classrooms start once its student hostel is finished, funded by the $368K classrooms campaign [NL Oct-26]. 2028: the government ends the end-of-primary National Exam, so Karimu expects a surge in secondary enrolment and is building secondary capacity first [NL Jul-26]. Dropout per year across the 11 school years: Arri 3.34%, Ayalagaya 1.39% [NL Jul-26]. The date and the building names come from the Drive file names (17 Dec 2026). ⚠ The photos show the buildings painted, roofed and lit, so the post says 'new hostels' but never 'completed', 'handed over' or 'students moved in' — confirm the status and whether the classrooms have started with the team before publishing. No students in any photo.",
      slides: [
        { layout: "cover", badge: "Education", eyebrow: "Tsaayo Secondary · Arri", title: "New hostels at Tsaayo Secondary.", highlight: "Tsaayo Secondary.", subtitle: "Boys' and girls' hostels, photographed on December 17, 2026.", photoFile: PH.tsaayoHostels, photoPosition: "center 40%" },
        { layout: "photo-text", theme: "white", eyebrow: "Inside", title: "Lights on. Lockers in.", highlight: "Lockers in.", body: "A dormitory room in the new **boys' hostel**. The girls' hostel stands next to it, with its own water tanks.", photoFile: PH.tsaayoDorm, photoPosition: "center 60%" },
        { layout: "stats", theme: "navy", eyebrow: "Why secondary, why now", title: "More students are coming.", highlight: "are coming.", stats: [
          { value: "2028", label: "the end-of-primary national exam ends: more students expected in secondary" },
          { value: "3.34%", label: "of Arri students drop out each year" },
          { value: "1.39%", label: "in Ayalagaya, further along the trajectory", color: "green" },
        ] },
        { layout: "cta", theme: "blue", eyebrow: "Next for Tsaayo", title: "Hostels now. Classrooms next.", highlight: "Classrooms next.", photoFile: PH.tsaayoGirls, photoPosition: "center 55%", actions: [
          { icon: "heart", title: "Follow Karimu", text: "See the Tsaayo classrooms go up." },
          { icon: "share", title: "Share", text: "Send this to someone who believes in secondary school for every child." },
        ] },
      ],
      pt: {
        title: "Tsaayo Secondary: novos alojamentos em Arri",
        copy: `Novos alojamentos na Tsaayo Secondary. 🏫

Estes são os novos alojamentos masculino e feminino da Tsaayo Secondary School, em Arri, fotografados em 17 de dezembro: pintados, cobertos, luzes acesas, armários instalados.

Por que alojamentos? A Karimu está ampliando primeiro o ensino secundário, porque mais alunos devem seguir para ele quando o exame nacional do fim do primário acabar, em 2028. Na Tsaayo, as novas salas de aula vêm em seguida.

Em Arri, 3,34% dos alunos abandonam a escola por ano. Em Ayalagaya, mais adiante no caminho, são 1,39%.

Acompanhe o começo das salas de aula.`,
        cta: "Acompanhe",
        hashtags: ["#Karimu", "#Tanzânia", "#Educação", "#Arri", "#EnsinoSecundário", "#ComunidadeLidera", "#HistóriasDeImpacto"],
        altText: "Dois prédios compridos cor de laranja com telhado cinza-azulado e caixas d'água pretas sobre uma base entre eles: os novos alojamentos da Tsaayo Secondary School, em Arri, Tanzânia. Próximos slides: um dormitório com armários e luzes acesas e o alojamento feminino.",
        slides: [
          { layout: "cover", badge: "Educação", eyebrow: "Tsaayo Secondary · Arri", title: "Novos alojamentos na Tsaayo Secondary.", highlight: "Tsaayo Secondary.", subtitle: "Alojamentos masculino e feminino, fotografados em 17 de dezembro de 2026.", photoFile: PH.tsaayoHostels, photoPosition: "center 40%" },
          { layout: "photo-text", theme: "white", eyebrow: "Por dentro", title: "Luzes acesas. Armários instalados.", highlight: "Armários instalados.", body: "Um dormitório do novo **alojamento masculino**. O alojamento feminino fica ao lado, com suas próprias caixas d'água.", photoFile: PH.tsaayoDorm, photoPosition: "center 60%" },
          { layout: "stats", theme: "navy", eyebrow: "Por que o secundário, por que agora", title: "Mais alunos estão chegando.", highlight: "estão chegando.", stats: [
            { value: "2028", label: "acaba o exame nacional do fim do primário: mais alunos devem seguir para o secundário" },
            { value: "3,34%", label: "dos alunos de Arri abandonam a escola por ano" },
            { value: "1,39%", label: "em Ayalagaya, mais adiante no caminho", color: "green" },
          ] },
          { layout: "cta", theme: "blue", eyebrow: "O próximo passo na Tsaayo", title: "Alojamentos agora. Salas de aula depois.", highlight: "Salas de aula depois.", photoFile: PH.tsaayoGirls, photoPosition: "center 55%", actions: [
            { icon: "heart", title: "Siga a Karimu", text: "Acompanhe as salas da Tsaayo subindo." },
            { icon: "share", title: "Compartilhe", text: "Mande para quem acredita em ensino secundário para toda criança." },
          ] },
        ],
      },
    }),

    post({
      id: "w261221-5", pillar: "Karimu Impact Stories", format: "Story", kformat: "story", size: "story", flagged: true,
      title: "Story: $1 of Matching Grants, $4.60 From Entrepreneurs", funnelStage: "Trust", persona: "Global Citizen, Philanthropic Investor", program: "Income — entrepreneurship matching grants",
      copy: `Story sequence (3 frames): the question → the answer → the graduates.

For every $1 Karimu invests in matching grants, entrepreneurs who graduated from the program invest $4.60 of their own money. In Q2 2026, 155 of 166 graduates qualified for the grants. 63% of 2026 participants are women.`,
      cta: "Tap the link / follow",
      hashtags: [],
      visual: "Story 9:16, 3 frames: poll (add the Instagram quiz sticker: $1 / $2 / $4.60) → stat card '$4.60' → story-cta with the Ayalagaya graduates photo and a link sticker to karimufoundation.org.",
      assets: "New library photo: '2026-11-06- Ayalagaya-Entrepreneur Graduation' (Drive > Karimu: Pictures). More from the Nyota Njema graduation in Ayalagaya (16 Nov 2026) on the Drive.",
      altText: "Story: a quiz about matching grants, the answer $4.60 for every $1, and women graduates of the entrepreneurship program in caps reading together at their graduation in Ayalagaya.",
      notes: "Figures: matching grants (Q2 2026): 155 of 166 graduates qualified; for every $1 Karimu invests in these grants, entrepreneurs invest $4.60 of their own money [NL Jul-26]. 2026 participants: 63% women, 33% youth [NL Jul-26]. Number-led post with faces: the Ayalagaya graduates photo (6 Nov 2026, from the Drive file name). The photo's graduation is not necessarily the cohort behind the Q2 figures, so the frame does not connect them. ⚠ The graduates are recognizable and not named: confirm consent. Graduate totals are not given (still open in 07-impact-facts.md).",
      slides: [
        { layout: "story-poll", theme: "navy", eyebrow: "Quick question", title: "Karimu puts in $1. How much do entrepreneurs add?", highlight: "How much do entrepreneurs add?", subtitle: "Matching grants for graduates of the entrepreneurship program, 2026." },
        { layout: "stat-card", theme: "blue", eyebrow: "The answer", value: "$4.60", label: "of their own money, for every $1 of matching grants.", note: "**155 of 166** graduates qualified for the grants (Q2 2026).", source: "Karimu COO newsletter, July 2026" },
        { layout: "story-cta", theme: "white", eyebrow: "Ayalagaya, November 2026", title: "Their business. Their money first.", highlight: "Their money first.", subtitle: "63% of 2026 participants are women.", photoFile: PH.grads, photoPosition: "center 8%" },
      ],
      pt: {
        title: "Story: US$ 1 de bolsa, US$ 4,60 dos empreendedores",
        copy: `Sequência de story (3 telas): a pergunta → a resposta → as formandas.

Para cada US$ 1 que a Karimu investe nas bolsas de contrapartida, os empreendedores formados pelo programa investem US$ 4,60 do próprio bolso. No 2º trimestre de 2026, 155 de 166 formandos se qualificaram para as bolsas. 63% dos participantes de 2026 são mulheres.`,
        cta: "Toque no link / siga",
        hashtags: [],
        altText: "Story: um quiz sobre bolsas de contrapartida, a resposta US$ 4,60 para cada US$ 1 e formandas do programa de empreendedorismo, de beca, lendo juntas na formatura em Ayalagaya.",
        slides: [
          { layout: "story-poll", theme: "navy", eyebrow: "Pergunta rápida", title: "A Karimu põe US$ 1. Quanto os empreendedores colocam?", highlight: "Quanto os empreendedores colocam?", subtitle: "Bolsas de contrapartida para formandos do programa de empreendedorismo, 2026." },
          { layout: "stat-card", theme: "blue", eyebrow: "A resposta", value: "US$ 4,60", label: "do próprio bolso, para cada US$ 1 de bolsa.", note: "**155 de 166** formandos se qualificaram para as bolsas (2º tri. 2026).", source: "Newsletter do COO da Karimu, julho de 2026" },
          { layout: "story-cta", theme: "white", eyebrow: "Ayalagaya, novembro de 2026", title: "O negócio é delas. O dinheiro também.", highlight: "O dinheiro também.", subtitle: "63% dos participantes de 2026 são mulheres.", photoFile: PH.grads, photoPosition: "center 8%" },
        ],
      },
    }),
  ];

  // ---- The same posts on Facebook, LinkedIn and YouTube, each in its format
  // (knowledge/06-channel-playbooks.md → "Cross-platform set"). Without
  // `slides`, a platform version reuses the Instagram slides.
  const SITE = "https://karimufoundation.org";
  const LI_IMG = { kformat: "landscape", size: "landscape", format: "Single image (1200×628)", link: SITE };
  const YT_IMG = { kformat: "square", size: "square", format: "Community post (image)", link: SITE };

  const PLATFORM_VERSIONS = {
    "w261221-1": {
      Facebook: { kformat: "single", size: "feed", format: "Single image", link: SITE,
        title: "Family Trip: One Family Has Come Three Times",
        copy: `One family has now come to Tanzania with Karimu three times. 🌍

In July 2026, four families joined our third Family Trip. The kids teamed up with Tanzanian students to build a working hydraulic arm in a physics project. Families harvested maize, made bricks, cooked chapati and milked cows. Parents met local entrepreneurs, teachers, medical professionals and community leaders.

Volunteers often tell us they came to help and went home changed. Some come back.

Spots for the 2027 trips are still open. Learn more and pre-register at ${SITE}`,
        cta: "Learn more about the 2027 trips", hashtags: ["#Karimu", "#FamilyTravel", "#Tanzania"],
        altText: "Visiting families, parents and children, smile with Tanzanian community members in front of thatched huts in Dabil, Tanzania.",
        versions: { "pt-BR": {
          title: "Viagem em Família: uma família já veio três vezes",
          copy: `Uma família já veio à Tanzânia com a Karimu três vezes. 🌍

Em julho de 2026, quatro famílias participaram da nossa terceira Viagem em Família. As crianças se juntaram a alunos tanzanianos para construir um braço hidráulico que funciona, num projeto de física. As famílias colheram milho, fizeram tijolos, cozinharam chapati e ordenharam vacas. Os pais conheceram empreendedores, professores, profissionais de saúde e lideranças locais.

Muitos voluntários contam que vieram ajudar e voltaram para casa transformados. Alguns voltam.

Ainda há vagas para as viagens de 2027. Saiba mais e faça a pré-inscrição em ${SITE}`,
          cta: "Saiba mais sobre as viagens de 2027", hashtags: ["#Karimu", "#ViagemEmFamília", "#Tanzânia"],
          altText: "Famílias visitantes, pais e crianças, sorriem com moradores tanzanianos diante de casas de palha em Dabil, na Tanzânia.",
        } } },
      LinkedIn: Object.assign({}, LI_IMG, {
        title: "Family Trip: One Family Has Come Three Times",
        copy: `One family has now joined Karimu's Family Trip three times.

In July 2026, four families spent a week in rural Tanzania. Their children built a working hydraulic arm with Tanzanian students; parents met entrepreneurs, teachers and health workers, and saw how community-led programs run day to day.

Repeat volunteers are a signal worth paying attention to: people return when the work is real and the relationships are two-way.

What would it take for your family, or your team, to see a program like this up close?

2027 trips, spots still open: ${SITE}`,
        cta: "Learn more", hashtags: ["#Volunteering", "#FamilyTravel", "#CommunityLed", "#Tanzania", "#SocialImpact"],
        altText: "Visiting families with Tanzanian community members in Dabil, with the headline 'One family has come three times.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Family Trip", badgeIcon: "people", eyebrow: "Karimu volunteers", title: "One family has come three times.", highlight: "three times.", subtitle: "Four families, one week in Tanzania. 2027 spots open.", photoFile: PH.family, photoPosition: "center 30%" }],
        versions: { "pt-BR": {
          title: "Viagem em Família: uma família já veio três vezes",
          copy: `Uma família já participou da Viagem em Família da Karimu três vezes.

Em julho de 2026, quatro famílias passaram uma semana na Tanzânia rural. As crianças construíram um braço hidráulico com alunos tanzanianos; os pais conheceram empreendedores, professores e profissionais de saúde, e viram de perto como funcionam programas liderados pela comunidade.

Voluntários que voltam são um sinal que vale observar: as pessoas retornam quando o trabalho é real e a relação é de mão dupla.

O que seria preciso para a sua família, ou a sua equipe, ver um programa assim de perto?

Viagens de 2027, ainda com vagas: ${SITE}`,
          cta: "Saiba mais", hashtags: ["#Voluntariado", "#ViagemEmFamília", "#ComunidadeLidera", "#Tanzânia", "#ImpactoSocial"],
          altText: "Famílias visitantes com moradores tanzanianos em Dabil, com o título 'Uma família já veio três vezes.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Viagem em Família", badgeIcon: "people", eyebrow: "Voluntários Karimu", title: "Uma família já veio três vezes.", highlight: "três vezes.", subtitle: "Quatro famílias, uma semana na Tanzânia. Vagas para 2027.", photoFile: PH.family, photoPosition: "center 30%" }],
        } },
      }),
      YouTube: Object.assign({}, YT_IMG, {
        title: "Family Trip: One Family Has Come Three Times",
        copy: `Four families, one week in Tanzania: a hydraulic arm built with Tanzanian students, maize harvests, brick-making and chapati. One family has now come three times. 2027 trips still have spots. Subscribe to see more from our volunteers.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Volunteer"],
        altText: "Visiting families with Tanzanian community members in Dabil, with the headline 'One family has come three times.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Family Trip", badgeIcon: "people", eyebrow: "Karimu volunteers", title: "One family has come three times.", highlight: "three times.", subtitle: "Four families, one week in Tanzania.", photoFile: PH.family, photoPosition: "center 30%" }],
        versions: { "pt-BR": {
          title: "Viagem em Família: uma família já veio três vezes",
          copy: `Quatro famílias, uma semana na Tanzânia: um braço hidráulico construído com alunos tanzanianos, colheita de milho, tijolos e chapati. Uma família já veio três vezes. Ainda há vagas para 2027. Inscreva-se para ver mais dos nossos voluntários.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Voluntariado"],
          altText: "Famílias visitantes com moradores tanzanianos em Dabil, com o título 'Uma família já veio três vezes.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Viagem em Família", badgeIcon: "people", eyebrow: "Voluntários Karimu", title: "Uma família já veio três vezes.", highlight: "três vezes.", subtitle: "Quatro famílias, uma semana na Tanzânia.", photoFile: PH.family, photoPosition: "center 30%" }],
        } },
      }),
    },

    "w261221-2": {
      Facebook: { kformat: "reel-cover", size: "story", format: "Reel", link: SITE,
        title: "Reel: Brush. Rinse. Smile.",
        copy: `Brush. Rinse. Smile. 🪥

In September 2026, Karimu volunteers taught oral hygiene lessons in all 18 primary schools, and every third-grade student had a dental check. The same group helped build the kitchen expansion at Ayalagaya Secondary School and checked all 320+ water points across Arri and Ayalagaya.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#OralHealth", "#Tanzania"],
        altText: "A volunteer dentist leads a toothbrushing lesson for a full classroom of students in Tanzania.",
        versions: { "pt-BR": {
          title: "Reel: escove, enxágue, sorria",
          copy: `Escove. Enxágue. Sorria. 🪥

Em setembro de 2026, voluntários da Karimu deram aulas de higiene bucal nas 18 escolas primárias, e todo aluno do 3º ano passou por um exame dental. O mesmo grupo ajudou a construir a ampliação da cozinha da Ayalagaya Secondary School e verificou todos os mais de 320 pontos de água de Arri e Ayalagaya.

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#SaúdeBucal", "#Tanzânia"],
          altText: "Uma dentista voluntária conduz uma aula de escovação para uma turma cheia de alunos na Tanzânia.",
        } } },
      LinkedIn: { kformat: "reel-cover", size: "story", format: "Native video", link: SITE,
        title: "Brush. Rinse. Smile.",
        copy: `18 primary schools, one week: oral hygiene lessons in every one, and a dental check for every third-grade student, measured with WHO metrics.

That was part of the September 2026 volunteer trip to Tanzania. The checks matter as much as the lessons: they give the schools and the health team a baseline they can track.

Skilled volunteering works best when it leaves data and habits behind, not just a good week.

What skills could your team bring to a program like this?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#SkilledVolunteering", "#GlobalHealth", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "Video: volunteers lead toothbrushing lessons in primary schools in Tanzania.",
        versions: { "pt-BR": {
          title: "Escove. Enxágue. Sorria.",
          copy: `18 escolas primárias, uma semana: aulas de higiene bucal em todas e exame dental para todo aluno do 3º ano, medido com os indicadores da OMS.

Isso fez parte da viagem de voluntários de setembro de 2026 à Tanzânia. Os exames importam tanto quanto as aulas: dão às escolas e à equipe de saúde uma linha de base para acompanhar.

O voluntariado especializado funciona melhor quando deixa dados e hábitos, não só uma boa semana.

Que habilidades a sua equipe poderia trazer para um programa assim?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#VoluntariadoEspecializado", "#SaúdeGlobal", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
          altText: "Vídeo: voluntários conduzem aulas de escovação em escolas primárias da Tanzânia.",
        } } },
      YouTube: { kformat: "reel-cover", size: "story", format: "Short", link: SITE,
        title: "Brush, rinse, smile: 18 schools in Tanzania #Shorts",
        copy: `Oral hygiene lessons in all 18 primary schools, and a dental check for every third grader: Karimu's September 2026 volunteer trip.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"],
        altText: "A volunteer dentist leads a toothbrushing lesson in a Tanzanian classroom.",
        versions: { "pt-BR": {
          title: "Escove, enxágue, sorria: 18 escolas #Shorts",
          copy: `Aulas de higiene bucal nas 18 escolas primárias e exame dental para todo aluno do 3º ano: a viagem de voluntários da Karimu de setembro de 2026.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"],
          altText: "Uma dentista voluntária conduz uma aula de escovação numa sala de aula da Tanzânia.",
        } } },
    },

    "w261221-3": {
      Facebook: { kformat: "carousel", size: "feed", format: "Carousel (multi-image post)", link: SITE,
        title: "New Year: Three Wards, One Direction",
        copy: `Happy New Year from Karimu! 🎉

As 2027 begins, here is where our three communities stand. Extreme poverty is 47.5% in Dabil, where the work has just begun; 15% in Arri, halfway through the trajectory; and 4.9% in Ayalagaya, where extreme poverty has been eliminated and programs run without Karimu.

In 2026 you helped raise $1,392,418.65, a record year. It will complete projects across all three wards and begin bringing clean water to Dabil.

Thank you for walking with these communities. Watch the 2026 highlight video (~17 min): https://youtu.be/mEPvgOiVoyc`,
        cta: "Watch the 2026 highlights", hashtags: ["#Karimu", "#HappyNewYear", "#Tanzania"],
        altText: "Carousel: students in Ayalagaya; extreme poverty by ward (Dabil 47.5%, Arri 15%, Ayalagaya 4.9%); thank you for $1,392,418.65; the 2027 next steps.",
        versions: { "pt-BR": {
          title: "Ano Novo: três distritos, uma direção",
          copy: `Feliz Ano Novo da Karimu! 🎉

No começo de 2027, é aqui que nossas três comunidades estão. A pobreza extrema é de 47,5% em Dabil, onde o trabalho acabou de começar; 15% em Arri, na metade do caminho; e 4,9% em Ayalagaya, onde a pobreza extrema foi eliminada e os programas funcionam sem a Karimu.

Em 2026, você ajudou a arrecadar US$ 1.392.418,65, um ano recorde. Esse valor vai concluir projetos nos três distritos e começar a levar água limpa a Dabil.

Obrigado por caminhar junto com essas comunidades. Assista ao vídeo de destaques de 2026 (~17 min): https://youtu.be/mEPvgOiVoyc`,
          cta: "Assista aos destaques de 2026", hashtags: ["#Karimu", "#FelizAnoNovo", "#Tanzânia"],
          altText: "Carrossel: alunos em Ayalagaya; pobreza extrema por distrito (Dabil 47,5%, Arri 15%, Ayalagaya 4,9%); obrigado pelos US$ 1.392.418,65; os próximos passos de 2027.",
        } } },
      LinkedIn: { kformat: "carousel", size: "feed", format: "Document carousel (PDF of the slides)", link: SITE,
        title: "New Year: Three Wards, One Direction",
        copy: `47.5% → 15% → 4.9%.

That is extreme poverty in the three Tanzanian wards where Karimu works, read as one trajectory: Dabil (work just begun), Arri (halfway), Ayalagaya (extreme poverty eliminated; programs run without Karimu).

The same model, at three stages, side by side. In 2026 supporters gave $1,392,418.65, which will complete projects in all three wards and begin clean water in Dabil.

For 2027: Dabil's first water phase, better classrooms in Arri, income and savings groups, and a dispensary in Dohom.

What evidence would convince you a poverty-elimination model can be replicated?

Highlights: https://youtu.be/mEPvgOiVoyc`,
        cta: "Watch the highlights", hashtags: ["#InternationalDevelopment", "#Philanthropy", "#ImpactMeasurement", "#Tanzania", "#SocialImpact"],
        altText: "Document carousel: extreme poverty by ward (Dabil 47.5%, Arri 15%, Ayalagaya 4.9%), $1,392,418.65 raised in 2026, and Karimu's 2027 focus areas.",
        versions: { "pt-BR": {
          title: "Ano Novo: três distritos, uma direção",
          copy: `47,5% → 15% → 4,9%.

Essa é a pobreza extrema nos três distritos da Tanzânia onde a Karimu trabalha, lida como uma só trajetória: Dabil (trabalho recém-começado), Arri (na metade), Ayalagaya (pobreza extrema eliminada; programas funcionam sem a Karimu).

O mesmo modelo, em três estágios, lado a lado. Em 2026, os apoiadores doaram US$ 1.392.418,65, que vão concluir projetos nos três distritos e começar a água limpa em Dabil.

Para 2027: a primeira fase da água de Dabil, salas melhores em Arri, renda e grupos de poupança, e um novo dispensário em Dohom.

Que evidência convenceria você de que um modelo de eliminação da pobreza pode ser replicado?

Destaques: https://youtu.be/mEPvgOiVoyc`,
          cta: "Assista aos destaques", hashtags: ["#DesenvolvimentoInternacional", "#Filantropia", "#AvaliaçãoDeImpacto", "#Tanzânia", "#ImpactoSocial"],
          altText: "Carrossel em documento: pobreza extrema por distrito (Dabil 47,5%, Arri 15%, Ayalagaya 4,9%), US$ 1.392.418,65 arrecadados em 2026 e as prioridades da Karimu para 2027.",
        } } },
      YouTube: Object.assign({}, YT_IMG, {
        title: "New Year: Three Wards, One Direction",
        copy: `Happy New Year! Extreme poverty in Karimu's three wards: Dabil 47.5%, Arri 15%, Ayalagaya 4.9%. Thank you for a record 2026: $1,392,418.65 raised. Watch our 2026 highlight video on this channel, and subscribe to follow 2027.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#HappyNewYear"],
        altText: "Students in an Ayalagaya classroom with the headline '47.5%. 15%. 4.9%.' and the three ward names.",
        slides: [{ layout: "stat-card", theme: "navy", eyebrow: "Extreme poverty, by ward", value: "4.9%", label: "in Ayalagaya, where extreme poverty has been eliminated.", note: "Arri **15%** · Dabil **47.5%**", source: "Karimu end-of-year newsletter, December 2026" }],
        versions: { "pt-BR": {
          title: "Ano Novo: três distritos, uma direção",
          copy: `Feliz Ano Novo! A pobreza extrema nos três distritos da Karimu: Dabil 47,5%, Arri 15%, Ayalagaya 4,9%. Obrigado por um 2026 recorde: US$ 1.392.418,65 arrecadados. Assista ao vídeo de destaques de 2026 neste canal e inscreva-se para acompanhar 2027.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#FelizAnoNovo"],
          altText: "Cartão com a pobreza extrema por distrito: Ayalagaya 4,9%, Arri 15%, Dabil 47,5%.",
          slides: [{ layout: "stat-card", theme: "navy", eyebrow: "Pobreza extrema, por distrito", value: "4,9%", label: "em Ayalagaya, onde a pobreza extrema foi eliminada.", note: "Arri **15%** · Dabil **47,5%**", source: "Newsletter de fim de ano da Karimu, dezembro de 2026" }],
        } },
      }),
    },

    "w261221-4": {
      Facebook: { kformat: "carousel", size: "feed", format: "Carousel (multi-image post)", link: SITE,
        title: "Tsaayo Secondary: New Hostels in Arri",
        copy: `New hostels at Tsaayo Secondary School, Arri. 🏫

These photos were taken on December 17: the new boys' and girls' hostels, painted and roofed, with lights on and lockers in the dormitories.

Why hostels, and why secondary school? In 2028 the government ends the end-of-primary national exam, and many more students are expected to move on to secondary school. So Karimu and the community are building secondary capacity first. At Tsaayo, new classrooms come next.

In Arri, 3.34% of students drop out each year; in Ayalagaya, further along the trajectory, 1.39%.

Follow the page to see the classrooms start, and read more at ${SITE}`,
        cta: "Follow the page", hashtags: ["#Karimu", "#Education", "#Tanzania"],
        altText: "Carousel: the new hostels at Tsaayo Secondary School in Arri; a dormitory with lockers; dropout figures for Arri and Ayalagaya; the girls' hostel.",
        versions: { "pt-BR": {
          title: "Tsaayo Secondary: novos alojamentos em Arri",
          copy: `Novos alojamentos na Tsaayo Secondary School, em Arri. 🏫

Estas fotos foram feitas em 17 de dezembro: os novos alojamentos masculino e feminino, pintados e cobertos, com luzes acesas e armários nos dormitórios.

Por que alojamentos, e por que o ensino secundário? Em 2028, o governo acaba com o exame nacional do fim do primário, e muito mais alunos devem seguir para o secundário. Por isso a Karimu e a comunidade estão ampliando primeiro o secundário. Na Tsaayo, as novas salas de aula vêm em seguida.

Em Arri, 3,34% dos alunos abandonam a escola por ano; em Ayalagaya, mais adiante no caminho, 1,39%.

Siga a página para ver as salas começarem e saiba mais em ${SITE}`,
          cta: "Siga a página", hashtags: ["#Karimu", "#Educação", "#Tanzânia"],
          altText: "Carrossel: os novos alojamentos da Tsaayo Secondary School, em Arri; um dormitório com armários; a evasão escolar em Arri e Ayalagaya; o alojamento feminino.",
        } } },
      LinkedIn: { kformat: "carousel", size: "feed", format: "Document carousel (PDF of the slides)", link: SITE,
        title: "Tsaayo Secondary: New Hostels in Arri",
        copy: `In 2028 Tanzania ends the national exam at the end of primary school. More students will move on to secondary school, and the schools need to be ready.

That is why Karimu and the Arri community are building secondary capacity first. At Tsaayo Secondary School, the new boys' and girls' hostels are up (photographed December 17); the school's new classrooms come next.

The dropout rate shows what is at stake: 3.34% a year in Arri, 1.39% in Ayalagaya, where the model has run its full course.

How early should a program plan for a policy change that is still two years away?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#Education", "#InternationalDevelopment", "#Planning", "#Tanzania", "#SocialImpact"],
        altText: "Document carousel: new hostels at Tsaayo Secondary School in Arri, a dormitory interior, and dropout rates for Arri (3.34%) and Ayalagaya (1.39%).",
        versions: { "pt-BR": {
          title: "Tsaayo Secondary: novos alojamentos em Arri",
          copy: `Em 2028, a Tanzânia acaba com o exame nacional do fim do ensino primário. Mais alunos vão seguir para o secundário, e as escolas precisam estar prontas.

Por isso a Karimu e a comunidade de Arri estão ampliando primeiro o ensino secundário. Na Tsaayo Secondary School, os novos alojamentos masculino e feminino estão de pé (fotografados em 17 de dezembro); as novas salas de aula da escola vêm em seguida.

A evasão escolar mostra o que está em jogo: 3,34% ao ano em Arri, 1,39% em Ayalagaya, onde o modelo completou o ciclo.

Com quanta antecedência um programa deve se preparar para uma mudança de política que ainda está a dois anos?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#Educação", "#DesenvolvimentoInternacional", "#Planejamento", "#Tanzânia", "#ImpactoSocial"],
          altText: "Carrossel em documento: novos alojamentos na Tsaayo Secondary School, em Arri, um dormitório por dentro e a evasão escolar em Arri (3,34%) e Ayalagaya (1,39%).",
        } } },
      YouTube: Object.assign({}, YT_IMG, {
        title: "Tsaayo Secondary: New Hostels in Arri",
        copy: `New boys' and girls' hostels at Tsaayo Secondary School in Arri, photographed on December 17. Secondary school comes first because more students are expected after 2028. New classrooms are next. Subscribe to watch them go up.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Education"],
        altText: "The new hostels at Tsaayo Secondary School, Arri, with the headline 'New hostels at Tsaayo Secondary.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Education", badgeIcon: "book", eyebrow: "Tsaayo Secondary · Arri", title: "New hostels at Tsaayo Secondary.", highlight: "Tsaayo Secondary.", subtitle: "Hostels now. Classrooms next.", photoFile: PH.tsaayoHostels, photoPosition: "center 40%" }],
        versions: { "pt-BR": {
          title: "Tsaayo Secondary: novos alojamentos em Arri",
          copy: `Novos alojamentos masculino e feminino na Tsaayo Secondary School, em Arri, fotografados em 17 de dezembro. O secundário vem primeiro porque mais alunos são esperados depois de 2028. As novas salas de aula vêm em seguida. Inscreva-se para acompanhar.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Educação"],
          altText: "Os novos alojamentos da Tsaayo Secondary School, em Arri, com o título 'Novos alojamentos na Tsaayo Secondary.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Educação", badgeIcon: "book", eyebrow: "Tsaayo Secondary · Arri", title: "Novos alojamentos na Tsaayo Secondary.", highlight: "Tsaayo Secondary.", subtitle: "Alojamentos agora. Salas de aula depois.", photoFile: PH.tsaayoHostels, photoPosition: "center 40%" }],
        } },
      }),
    },

    "w261221-5": {
      Facebook: { kformat: "story", size: "story", format: "Story", link: SITE,
        title: "Story: $1 of Matching Grants, $4.60 From Entrepreneurs",
        copy: `Story sequence (3 frames), same as Instagram: the quiz → the answer: for every $1 of matching grants, entrepreneurs invest $4.60 of their own money (155 of 166 graduates qualified, Q2 2026) → the Ayalagaya graduates. Add the quiz sticker and a link sticker to ${SITE}.`,
        cta: "Tap the link / follow", hashtags: [],
        altText: "Story: a quiz about matching grants, the answer $4.60 for every $1, and women graduates of the entrepreneurship program in Ayalagaya.",
        versions: { "pt-BR": {
          title: "Story: US$ 1 de bolsa, US$ 4,60 dos empreendedores",
          copy: `Sequência de story (3 telas), igual ao Instagram: o quiz → a resposta: para cada US$ 1 de bolsa de contrapartida, os empreendedores investem US$ 4,60 do próprio bolso (155 de 166 formandos se qualificaram, 2º tri. 2026) → as formandas de Ayalagaya. Adicione o sticker de quiz e um sticker de link para ${SITE}.`,
          cta: "Toque no link / siga", hashtags: [],
          altText: "Story: um quiz sobre bolsas de contrapartida, a resposta US$ 4,60 para cada US$ 1 e formandas do programa de empreendedorismo em Ayalagaya.",
        } } },
      LinkedIn: Object.assign({}, LI_IMG, {
        title: "$1 of Matching Grants, $4.60 From Entrepreneurs",
        copy: `$4.60 of their own money for every $1 of grant.

That is what graduates of Karimu's entrepreneurship program in Tanzania put into their businesses alongside matching grants (Q2 2026). 155 of 166 graduates qualified. 63% of 2026 participants are women.

A matching grant only works when the recipient has skin in the game. Here, the entrepreneurs carry most of the investment, and the grant follows their commitment.

What ratio would convince you that a grant is building a business, not replacing one?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#Entrepreneurship", "#WomenInBusiness", "#ImpactInvesting", "#Tanzania", "#SocialImpact"],
        altText: "Women graduates of the entrepreneurship program in Ayalagaya, with the figure '$4.60 for every $1.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Entrepreneurs", badgeIcon: "people", eyebrow: "Matching grants · 2026", title: "$4.60 for every $1.", highlight: "for every $1.", subtitle: "What graduates invest of their own money alongside each grant dollar.", photoFile: PH.grads, photoPosition: "center 25%" }],
        versions: { "pt-BR": {
          title: "US$ 1 de bolsa, US$ 4,60 dos empreendedores",
          copy: `US$ 4,60 do próprio bolso para cada US$ 1 de bolsa.

É o que os formandos do programa de empreendedorismo da Karimu na Tanzânia colocam nos seus negócios junto com as bolsas de contrapartida (2º tri. 2026). 155 de 166 formandos se qualificaram. 63% dos participantes de 2026 são mulheres.

Uma bolsa de contrapartida só funciona quando quem recebe também arrisca. Aqui, os empreendedores fazem a maior parte do investimento, e a bolsa acompanha o compromisso deles.

Que proporção convenceria você de que uma bolsa está construindo um negócio, e não o substituindo?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#Empreendedorismo", "#MulheresEmpreendedoras", "#InvestimentoDeImpacto", "#Tanzânia", "#ImpactoSocial"],
          altText: "Formandas do programa de empreendedorismo em Ayalagaya, com o número 'US$ 4,60 para cada US$ 1.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Empreendedoras", badgeIcon: "people", eyebrow: "Bolsas de contrapartida · 2026", title: "US$ 4,60 para cada US$ 1.", highlight: "para cada US$ 1.", subtitle: "O que os formandos investem do próprio bolso junto com cada dólar de bolsa.", photoFile: PH.grads, photoPosition: "center 25%" }],
        } },
      }),
      YouTube: Object.assign({}, YT_IMG, {
        title: "$1 of Matching Grants, $4.60 From Entrepreneurs",
        copy: `Quick quiz: Karimu puts $1 into a matching grant. How much do the entrepreneurs add? $4.60 of their own money (Q2 2026). 155 of 166 graduates qualified. Subscribe to meet more of them.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Entrepreneurship"],
        altText: "Women graduates of the entrepreneurship program in Ayalagaya, with the headline '$4.60 for every $1.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Entrepreneurs", badgeIcon: "people", eyebrow: "Matching grants · 2026", title: "$4.60 for every $1.", highlight: "for every $1.", subtitle: "Graduates invest their own money first.", photoFile: PH.grads, photoPosition: "center 25%" }],
        versions: { "pt-BR": {
          title: "US$ 1 de bolsa, US$ 4,60 dos empreendedores",
          copy: `Quiz rápido: a Karimu põe US$ 1 numa bolsa de contrapartida. Quanto os empreendedores colocam? US$ 4,60 do próprio bolso (2º tri. 2026). 155 de 166 formandos se qualificaram. Inscreva-se para conhecer mais deles.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Empreendedorismo"],
          altText: "Formandas do programa de empreendedorismo em Ayalagaya, com o título 'US$ 4,60 para cada US$ 1.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Empreendedoras", badgeIcon: "people", eyebrow: "Bolsas de contrapartida · 2026", title: "US$ 4,60 para cada US$ 1.", highlight: "para cada US$ 1.", subtitle: "Os formandos investem primeiro o próprio dinheiro.", photoFile: PH.grads, photoPosition: "center 25%" }],
        } },
      }),
    },
  };

  NEW.forEach((p) => {
    if (!PLATFORM_VERSIONS[p.id]) return;
    p.platforms = PLATFORM_VERSIONS[p.id];
    p.channels = ["Instagram", "Facebook", "LinkedIn", "YouTube"];
  });

  // Insert each new post right after the last existing post of its pillar,
  // so the queue reads by theme.
  NEW.forEach((p) => {
    let at = -1;
    POSTS.forEach((x, i) => { if (x.pillar === p.pillar) at = i; });
    POSTS.splice(at + 1, 0, p);
  });
})();
