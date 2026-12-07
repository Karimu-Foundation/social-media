// posts-batch-2026-12-07.js — weekly routine, Monday 7 Dec 2026.
// 5 Instagram drafts. Rotation started at Institutional & Special Dates
// (next=4): Institutional (year-end: "2026 in numbers"), Newsletter & Channel
// Push → replaced by Impact Stories (n11/n12 ran on 2026-11-20, within 3
// weeks), Impact Stories, Karimu Talks, Transformed Volunteers.
// English (primary) + Portuguese, in the Karimu templates.
//
// No new COO newsletter or Annual Report this week: every figure is from
// knowledge/07-impact-facts.md (unchanged), with its source tag in `notes`.
// Photos: 6 added to the library this run (organized Sept 2026 folder and
// Karimu: Pictures), plus 2 already in it. All posts start as Pending.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const L = "images/library/";
  const PH = {
    leadSmiles: L + "11RiLg1wzS.jpg", // Students smiling, leadership program, Ayalagaya ward, 26 Sep 2026
    classroom: L + "1KDDwQhyrI.jpg",  // Smiling student, Ayalagaya High School classroom, 22 Sep 2026
    arriFlow: L + "16lR7PiRgp.jpg",   // Flow-rate testing of the Arri water expansion, 22 Oct 2026
    maternity: L + "1fjumgtxOX.jpg",  // Maternity building + ambulance, Dareda Kati Health Center, 23 Sep 2026
    madeline: L + "1icUvYnOgg.jpg",   // Staff portrait, Madeline Kaaya, 9 Apr 2026
    stein: L + "1UerZLCoyv.jpg",      // Dr. Sharon Stein with Dareda Kati Health Center staff, 12 Jul 2026
  };

  function post(o) {
    return Object.assign({
      channels: ["Instagram"], style: "karimu", language: "en-US", link: "n/a — Link in bio",
      images: [], flagged: false, batch: "2026-12-07",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    // ================================================= Institutional & Special Dates (year-end)
    post({
      id: "w261207-1", pillar: "Institutional & Special Dates", format: "Carousel", kformat: "carousel", size: "feed",
      title: "2026 in Numbers", funnelStage: "Trust", persona: "Compassionate Contributor, Global Citizen", program: "Year-end — year in numbers",
      copy: `2026, in numbers. 📊

4,550 farmers in the biochar program this season. 3,673 households interviewed door to door in Dabil. 912 people in the entrepreneurship program since it began. And the $368K secondary-classrooms goal, reached.

One year after graduating, entrepreneurs' median income is up 342%. Savings-group loans: 100% repaid on time.

The communities did the work. Thank you for walking with them. Share this with someone who should see it.`,
      cta: "Share the year with someone",
      hashtags: ["#Karimu", "#Tanzania", "#YearInNumbers", "#2026", "#CommunityLed", "#Impact"],
      visual: "Carousel 4:5, 4 slides: cover (students smiling at the leadership program) → numbers 1 (reach) → numbers 2 (income and savings) → thanks + follow/share CTA (Ayalagaya High School classroom).",
      assets: "Library photos: students at the leadership program, Ayalagaya ward, 26 Sep 2026 (Drive > organized Sept 2026 folder > Leadership Program 2026); student at Ayalagaya High School, 22 Sep 2026.",
      altText: "Smiling secondary students in navy uniforms crowd into a classroom; the slides list Karimu's 2026 figures, from 4,550 biochar farmers to 100% on-time loan repayment.",
      notes: "Year-end special date (Dec): 'year in numbers'. Figures: 4,550 farmers in the 2026/27 biochar cycle [NL Oct-26]; 3,673 households interviewed in the Dabil baseline survey [NL Jul-26]; 912 entrepreneurship participants since the program began, 607 Arri + 305 Ayalagaya [NL Jul-26] [NL Oct-26] — participants, not graduates; $368K secondary-classrooms campaign goal reached [NL Oct-26]; +342% median / +195% average income one year after graduation, 2026 assessment [NL Jul-26]; 100% on-time repayment of savings-group financial assistance [NL Jul-26]; $4.60 invested by entrepreneurs for every $1 of Karimu matching grants, Q2 2026 [NL Jul-26]. The $368K is a campaign result, written as thanks, not as an ask. ⚠ The cover photo is from the leadership program for secondary students (folder: Ayalagaya ward); students are not named.",
      slides: [
        { layout: "cover", badge: "Year in numbers", eyebrow: "2026", title: "2026 in numbers. Built by the community.", highlight: "Built by the community.", subtitle: "A look back at the year in Ayalagaya, Arri and Dabil.", photoFile: PH.leadSmiles, photoPosition: "center 35%" },
        { layout: "stats", theme: "blue", eyebrow: "Reach", title: "More people. More places.", highlight: "More places.", stats: [
          { value: "4,550", label: "farmers in the biochar program, 2026/27 season" },
          { value: "3,673", label: "households interviewed door to door in Dabil, 2026" },
          { value: "912", label: "people in the entrepreneurship program since it began" },
          { value: "$368K", label: "secondary-classrooms campaign goal, reached in 2026" },
        ] },
        { layout: "stats", theme: "white", eyebrow: "Income & savings", title: "Families earn more. Groups repay.", highlight: "Groups repay.", stats: [
          { value: "+342%", label: "median income, one year after graduation (2026 assessment)", color: "orange" },
          { value: "+195%", label: "average income, one year after graduation (2026 assessment)", color: "orange" },
          { value: "100%", label: "of savings-group loans repaid on time", color: "green" },
          { value: "$4.60", label: "invested by entrepreneurs for every $1 of matching grants (Q2 2026)", color: "green" },
        ] },
        { layout: "cta", theme: "navy", eyebrow: "Thank you", title: "Their year. Your support. Thank you.", highlight: "Thank you.", photoFile: PH.classroom, photoPosition: "center 40%", actions: [
          { icon: "heart", title: "Follow Karimu", text: "See what 2027 brings." },
          { icon: "share", title: "Share", text: "Send this to someone who should see it." },
        ] },
      ],
      pt: {
        title: "2026 em números",
        copy: `2026, em números. 📊

4.550 agricultores no programa de biochar nesta safra. 3.673 famílias entrevistadas porta a porta em Dabil. 912 pessoas no programa de empreendedorismo desde o início. E a meta de US$ 368 mil para salas do ensino secundário, alcançada.

Um ano depois da formatura, a renda mediana dos empreendedores subiu 342%. Empréstimos dos grupos de poupança: 100% pagos em dia.

Quem fez o trabalho foram as comunidades. Obrigado por caminhar junto com elas. Compartilhe com alguém que precisa ver isso.`,
        cta: "Compartilhe o ano com alguém",
        hashtags: ["#Karimu", "#Tanzânia", "#AnoEmNúmeros", "#2026", "#ComunidadeLidera", "#Impacto"],
        altText: "Alunos do ensino secundário de uniforme azul-marinho, sorrindo, reunidos numa sala de aula; os slides listam os números da Karimu em 2026, de 4.550 agricultores no biochar a 100% dos empréstimos pagos em dia.",
        slides: [
          { layout: "cover", badge: "Ano em números", eyebrow: "2026", title: "2026 em números. Construído pela comunidade.", highlight: "Construído pela comunidade.", subtitle: "Um olhar sobre o ano em Ayalagaya, Arri e Dabil.", photoFile: PH.leadSmiles, photoPosition: "center 35%" },
          { layout: "stats", theme: "blue", eyebrow: "Alcance", title: "Mais pessoas. Mais lugares.", highlight: "Mais lugares.", stats: [
            { value: "4.550", label: "agricultores no programa de biochar, safra 2026/27" },
            { value: "3.673", label: "famílias entrevistadas porta a porta em Dabil, 2026" },
            { value: "912", label: "pessoas no programa de empreendedorismo desde o início" },
            { value: "US$ 368 mil", label: "meta da campanha de salas do secundário, alcançada em 2026" },
          ] },
          { layout: "stats", theme: "white", eyebrow: "Renda e poupança", title: "As famílias ganham mais. Os grupos pagam.", highlight: "Os grupos pagam.", stats: [
            { value: "+342%", label: "renda mediana, um ano após a formatura (avaliação de 2026)", color: "orange" },
            { value: "+195%", label: "renda média, um ano após a formatura (avaliação de 2026)", color: "orange" },
            { value: "100%", label: "dos empréstimos dos grupos de poupança pagos em dia", color: "green" },
            { value: "US$ 4,60", label: "investidos pelos empreendedores para cada US$ 1 de doação equivalente (2º tri 2026)", color: "green" },
          ] },
          { layout: "cta", theme: "navy", eyebrow: "Obrigado", title: "O ano é deles. O apoio é seu. Obrigado.", highlight: "Obrigado.", photoFile: PH.classroom, photoPosition: "center 40%", actions: [
            { icon: "heart", title: "Siga a Karimu", text: "Veja o que 2027 vai trazer." },
            { icon: "share", title: "Compartilhe", text: "Mande para alguém que precisa ver isso." },
          ] },
        ],
      },
    }),

    // ================================================= Karimu Impact Stories (1)
    post({
      id: "w261207-2", pillar: "Karimu Impact Stories", format: "News card", kformat: "single", size: "feed", flagged: true,
      title: "Arri: Almost Five Times More Water", funnelStage: "Trust", persona: "Global Citizen, Compassionate Contributor", program: "Water — Arri expansion",
      copy: `Almost five times more water is now entering Arri's water system. 💧

The expansion is complete and in testing. Earlier this year, the community trenched by hand and carried the pipes up the mountains by hand. Now the new pipeline is running, and it points to an end to water scarcity in Arri, a ward of ~20,000 residents.

In the photo: flow-rate testing at the new pipeline, October 2026.

Follow along as the testing continues.`,
      cta: "Follow along as the testing continues",
      hashtags: ["#Karimu", "#Tanzania", "#CleanWater", "#Arri", "#CommunityLed", "#ImpactStories"],
      visual: "Single image 4:5, news layout: 'News' tag + October 2026, headline with the figure, photo of water pouring from the new pipe into the tank during flow-rate testing, two lines of context.",
      assets: "New library photo: '2026-10-22-Arri-Expansion of Arri water project- water flow rate testing' (Drive > Karimu: Pictures, newest-material folder).",
      altText: "A man leans over the wall of a concrete tank as water gushes from a large metal pipe into it, with green hills behind, during testing of the Arri water expansion in Tanzania.",
      notes: "Arri expansion work completed, now in testing; almost fivefold increase in the amount of water entering the system, 'indicating an end to water scarcity in Arri' [NL Oct-26]. Community trenching and carrying pipes up the mountains by hand [NL Jul-26]. ~20,000 residents [NL Jul-26]. 'Almost five times more water' = the newsletter's 'almost fivefold increase', same value. ⚠ The man in the photo is not named; confirm who he is (staff, engineer or community member) and consent before publishing. Last Arri water posts (n02 maintenance, n07 trenching Reel, 2026-11-20) told the earlier stages; this is the result.",
      slides: [{ layout: "news", theme: "white", tag: "News", date: "October 2026", title: "Almost five times more water for Arri.", highlight: "five times more water", photoFile: PH.arriFlow, photoPosition: "center 38%", body: "The **expansion of Arri's water system** is complete and in testing. The community dug the trenches and carried the pipes by hand." }],
      pt: {
        title: "Arri: quase cinco vezes mais água",
        copy: `Quase cinco vezes mais água está entrando agora no sistema de água de Arri. 💧

A ampliação está pronta e em fase de testes. No começo do ano, a comunidade cavou as valas à mão e carregou os canos montanha acima à mão. Agora a nova tubulação está funcionando, e isso indica o fim da falta de água em Arri, um distrito com ~20.000 moradores.

Na foto: teste de vazão na nova tubulação, outubro de 2026.

Acompanhe os testes.`,
        cta: "Acompanhe os testes",
        hashtags: ["#Karimu", "#Tanzânia", "#ÁguaLimpa", "#Arri", "#ComunidadeLidera", "#HistóriasDeImpacto"],
        altText: "Um homem se debruça sobre a parede de um reservatório de concreto enquanto a água jorra de um grande cano de metal, com morros verdes ao fundo, durante o teste da ampliação do sistema de água de Arri, na Tanzânia.",
        slides: [{ layout: "news", theme: "white", tag: "Novidade", date: "Outubro de 2026", title: "Quase cinco vezes mais água para Arri.", highlight: "cinco vezes mais água", photoFile: PH.arriFlow, photoPosition: "center 38%", body: "A **ampliação do sistema de água de Arri** está pronta e em testes. A comunidade cavou as valas e carregou os canos à mão." }],
      },
    }),

    // ================================================= Karimu Impact Stories (2)
    post({
      id: "w261207-3", pillar: "Karimu Impact Stories", format: "Single Image", kformat: "single", size: "feed", flagged: true,
      title: "Built for 50–60 Births a Month. Now Over 300.", funnelStage: "Trust", persona: "Compassionate Contributor, Global Citizen", program: "Health — Dareda Kati maternity",
      copy: `The maternity ward at Dareda Kati Health Center was built for 50–60 births a month. Today it delivers over 300 births a month, including more than 30 C-sections. 🤱

Women travel hundreds of kilometers to give birth here, because the center became the best in the Manyara Region. It once was a two-room dispensary without running water.

Today it runs independently, without support from Karimu, and the government has provided it with an ambulance.

Share this with someone who cares about mothers' health.`,
      cta: "Share with someone who cares about mothers' health",
      hashtags: ["#Karimu", "#Tanzania", "#MaternalHealth", "#DaredaKati", "#CommunityLed", "#ImpactStories"],
      visual: "Single image 4:5, photo-headline: the maternity building ('Jengo la Wazazi') and the ambulance, with a health worker; headline with the figures.",
      assets: "New library photo: '2026-09-23-Ayalagaya Ward-DK Health Center-01' (Drive > organized Sept 2026 folder > Dispensaries and Health Center > Dareda Kati Health Center > 2026 DK Health Center in Operation).",
      altText: "A health worker in a white coat talks with a visitor outside the maternity building at Dareda Kati Health Center, an ambulance parked behind them.",
      notes: "Maternity ward expansion complete; built for 50–60 births/month, now over 300 births per month including more than 30 C-sections; women travel hundreds of kilometres [NL Jul-26]. Best health center in the Manyara Region; once a two-room dispensary without running water [SC] [NL Jul-26]. The government provided an ambulance; the center operates independently without any support from Karimu [NL Oct-26]. Framed as the facts file asks: demand outran design capacity because the center became the region's best. ⚠ The health worker and the visitor (a September 2026 volunteer) are not named: confirm consent before publishing. 'Over 300' and 'more than 30' copied as written.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Health", badgeIcon: "health", eyebrow: "Dareda Kati Health Center", title: "Built for 50–60 births a month. Now over 300.", highlight: "Now over 300.", subtitle: "Including more than 30 C-sections. Women travel hundreds of kilometers to give birth here.", photoFile: PH.maternity, photoPosition: "center 30%" }],
      pt: {
        title: "Feita para 50–60 partos por mês. Hoje, mais de 300.",
        copy: `A maternidade do Centro de Saúde de Dareda Kati foi feita para 50–60 partos por mês. Hoje ela realiza mais de 300 partos por mês, incluindo mais de 30 cesáreas. 🤱

Mulheres viajam centenas de quilômetros para dar à luz ali, porque o centro se tornou o melhor da região de Manyara. Antes, era um posto de saúde de duas salas, sem água encanada.

Hoje ele funciona de forma independente, sem apoio da Karimu, e o governo doou uma ambulância.

Compartilhe com alguém que se importa com a saúde das mães.`,
        cta: "Compartilhe com quem se importa com a saúde das mães",
        hashtags: ["#Karimu", "#Tanzânia", "#SaúdeMaterna", "#DaredaKati", "#ComunidadeLidera", "#HistóriasDeImpacto"],
        altText: "Um profissional de saúde de jaleco branco conversa com uma visitante em frente ao prédio da maternidade do Centro de Saúde de Dareda Kati, com uma ambulância estacionada atrás.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Saúde", badgeIcon: "health", eyebrow: "Centro de Saúde de Dareda Kati", title: "Feita para 50–60 partos por mês. Hoje, mais de 300.", highlight: "Hoje, mais de 300.", subtitle: "Incluindo mais de 30 cesáreas. Mulheres viajam centenas de quilômetros para dar à luz ali.", photoFile: PH.maternity, photoPosition: "center 30%" }],
      },
    }),

    // ================================================= Karimu Talks
    post({
      id: "w261207-4", pillar: "Karimu Talks", format: "Story", kformat: "story", size: "story", flagged: true,
      title: "Karimu Talks Story: Madeline Kaaya and the Dropout Rate", funnelStage: "Trust", persona: "Global Citizen, Philanthropic Investor", program: "Education — dropout rate",
      copy: `Story sequence (3 frames): who works on Education → the question → the answer.

Madeline Kaaya is part of Karimu's Education team in Tanzania. The school dropout rate falls as a ward moves through the work: 5.83% a year in Dabil, where it is beginning, 3.34% in Arri, and 1.39% in Ayalagaya, where it is complete.`,
      cta: "Tap the link / follow",
      hashtags: [],
      visual: "Story 9:16, 3 frames: intro (portrait) → poll sticker → answer (stat card) with the three wards. Add the poll sticker in Instagram (options: Dabil / Arri / Ayalagaya).",
      assets: "New library photo: staff portrait of Madeline Kaaya, 9 Apr 2026 (Drive > Karimu: Pictures > Karimu staff).",
      altText: "Story introducing Madeline Kaaya, from Karimu's Education team, and the school dropout rate in three wards: 5.83% a year in Dabil, 3.34% in Arri and 1.39% in Ayalagaya.",
      notes: "School dropout rate across the 11 combined years of primary + secondary: Dabil 5.83%/yr → Arri 3.34%/yr → Ayalagaya 1.39%/yr [NL Jul-26] — 'the single strongest proof-of-model stat'. Ayalagaya's trajectory is complete; Arri roughly halfway; Dabil just beginning [NL Jul-26]. Madeline Kaaya is on the named-people list (Education). No words are attributed to her. ⚠ Confirm consent, current role and how Madeline wants to be introduced. The portrait shows a small brand logo on the shirt, off-centre; acceptable but check.",
      slides: [
        { layout: "photo-headline", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Education", title: "Meet Madeline Kaaya.", highlight: "Madeline Kaaya.", subtitle: "Karimu's Education team, working with schools in Tanzania.", photoFile: PH.madeline, photoPosition: "center 25%" },
        { layout: "story-poll", theme: "navy", eyebrow: "Quick question", title: "Where do the fewest students drop out of school?", highlight: "drop out of school?", subtitle: "Dabil, where the work is beginning? Arri, halfway? Or Ayalagaya, where it is complete?" },
        { layout: "stat-card", theme: "blue", eyebrow: "The answer: Ayalagaya", value: "1.39%", label: "of students drop out each year in Ayalagaya.", note: "Arri: **3.34%** a year. Dabil: **5.83%**. The rate falls as the community moves through the work.", source: "Karimu COO newsletter, July 2026 · 11 school years, primary + secondary" },
      ],
      pt: {
        title: "Story Karimu Talks: Madeline Kaaya e a evasão escolar",
        copy: `Sequência de story (3 telas): quem trabalha na Educação → a pergunta → a resposta.

Madeline Kaaya faz parte da equipe de Educação da Karimu na Tanzânia. A evasão escolar cai à medida que um distrito avança no trabalho: 5,83% ao ano em Dabil, onde ele está começando, 3,34% em Arri e 1,39% em Ayalagaya, onde está concluído.`,
        cta: "Toque no link / siga",
        hashtags: [],
        altText: "Story apresentando Madeline Kaaya, da equipe de Educação da Karimu, e a evasão escolar em três distritos: 5,83% ao ano em Dabil, 3,34% em Arri e 1,39% em Ayalagaya.",
        slides: [
          { layout: "photo-headline", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Educação", title: "Conheça Madeline Kaaya.", highlight: "Madeline Kaaya.", subtitle: "Equipe de Educação da Karimu, junto às escolas na Tanzânia.", photoFile: PH.madeline, photoPosition: "center 25%" },
          { layout: "story-poll", theme: "navy", eyebrow: "Pergunta rápida", title: "Onde menos alunos abandonam a escola?", highlight: "abandonam a escola?", subtitle: "Dabil, onde o trabalho começa? Arri, na metade? Ou Ayalagaya, onde ele está concluído?" },
          { layout: "stat-card", theme: "blue", eyebrow: "A resposta: Ayalagaya", value: "1,39%", label: "dos alunos abandonam a escola por ano em Ayalagaya.", note: "Arri: **3,34%** ao ano. Dabil: **5,83%**. A taxa cai à medida que a comunidade avança no trabalho.", source: "Newsletter do COO da Karimu, julho de 2026 · 11 anos escolares, primário + secundário" },
        ],
      },
    }),

    // ================================================= Karimu Transformed Volunteers
    post({
      id: "w261207-5", pillar: "Karimu Transformed Volunteers", format: "Single Image", kformat: "square", size: "square", flagged: true,
      title: "Dr. Sharon Stein: The Ultrasound, Beyond Pregnancy", funnelStage: "Attract", persona: "Adventure Philanthropist", program: "Volunteer trips — skills volunteering",
      copy: `Dr. Sharon Stein is a radiologist. On her trip with Karimu in July 2026, she trained the staff of Dareda Kati Health Center to use their ultrasound machine beyond pregnancy exams. 🩺

The center serves over 40,000 people. New skills stay with the team long after a volunteer flies home.

Have a skill to share? Learn more about our volunteer program through the link in bio.`,
      cta: "Learn more about our volunteer program",
      hashtags: ["#Karimu", "#Tanzania", "#Volunteering", "#VolunteerTrip", "#GlobalHealth", "#CommunityLed"],
      visual: "Square 1:1, photo-headline: Dr. Sharon Stein with three Dareda Kati Health Center staff in front of the maternity mural; headline about the training.",
      assets: "Library photo: 'Dareda Kati Health Center — Dr. Stein with staff', 12 Jul 2026 (Drive > Karimu: Pictures).",
      altText: "Dr. Sharon Stein, in a white coat, stands with three Dareda Kati Health Center staff members in front of a painted mural of parents with a newborn.",
      notes: "Dr. Sharon Stein, radiologist, joined the trip and trained Dareda Kati Health Center staff on using their ultrasound machine beyond pregnancy exams [NL Jul-26]. Dareda Kati Health Center serves over 40,000 people [SC]. Dr. Stein is on the named-people list. ⚠ Confirm consent and title; the badge on the coat of the woman on the left does not clearly read 'Sharon' — confirm she is Dr. Stein. The photo is dated 12 Jul 2026, before the 14–21 July Family Trip, so the post says 'her trip in July 2026' rather than naming the Family Trip. The three staff members are not named; confirm consent.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Volunteers", badgeIcon: "people", eyebrow: "July 2026", title: "One radiologist. Skills that stay.", highlight: "Skills that stay.", subtitle: "Dr. Sharon Stein trained Dareda Kati Health Center staff in ultrasound beyond pregnancy.", photoFile: PH.stein, photoPosition: "center 18%" }],
      pt: {
        title: "Dra. Sharon Stein: o ultrassom, além da gravidez",
        copy: `A Dra. Sharon Stein é radiologista. Na viagem com a Karimu em julho de 2026, ela treinou a equipe do Centro de Saúde de Dareda Kati para usar o aparelho de ultrassom além dos exames de gravidez. 🩺

O centro atende mais de 40.000 pessoas. O conhecimento novo fica com a equipe muito depois que o voluntário volta para casa.

Tem uma habilidade para compartilhar? Conheça nosso programa de voluntariado pelo link na bio.`,
        cta: "Conheça nosso programa de voluntariado",
        hashtags: ["#Karimu", "#Tanzânia", "#Voluntariado", "#ViagemVoluntária", "#SaúdeGlobal", "#ComunidadeLidera"],
        altText: "A Dra. Sharon Stein, de jaleco branco, ao lado de três profissionais do Centro de Saúde de Dareda Kati, em frente a um mural pintado de pais com um recém-nascido.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Voluntários", badgeIcon: "people", eyebrow: "Julho de 2026", title: "Uma radiologista. Conhecimento que fica.", highlight: "Conhecimento que fica.", subtitle: "A Dra. Sharon Stein treinou a equipe de Dareda Kati em ultrassom além da gravidez.", photoFile: PH.stein, photoPosition: "center 18%" }],
      },
    }),
  ];

  // Insert each new post right after the last existing post of its pillar,
  // so the queue reads by theme.
  NEW.forEach((p) => {
    let at = -1;
    POSTS.forEach((x, i) => { if (x.pillar === p.pillar) at = i; });
    POSTS.splice(at + 1, 0, p);
  });
})();
