// posts-batch-2026-12-28.js — weekly routine, Monday 28 Dec 2026.
// 5 Instagram drafts. Rotation started at Karimu Talks (next=1): Karimu Talks,
// Karimu Transformed Volunteers, Shorts & Reels, Institutional & Special Dates,
// Newsletter & Channel Push (skipped: w261214-3 ran on 2026-12-14, within 3
// weeks → Karimu Impact Stories). New Year already has w261221-3, so the
// Institutional post is the second anniversary of the Arri water inauguration
// (January 4, 2025), which falls in the next 14 days.
// English (primary) + Portuguese, in the Karimu templates, each also on
// Facebook, LinkedIn and YouTube in its own format (PLATFORM_VERSIONS below).
//
// No new COO newsletter or Annual Report this week: every figure is from
// knowledge/07-impact-facts.md, with its source tag in `notes`. Photos: 12
// added to the library this run. All posts start as Pending.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const L = "images/library/";
  const PH = {
    catherine: L + "1QR2z7KilJ.jpg",   // Staff portrait, Catherine (Health), 9 Apr 2026
    waterCheck: L + "15JK8Fy3n5.jpg",  // Resident and volunteers at an Ayalagaya water point, 22 Sep 2026
    savingsBox: L + "1RX6vyetNT.jpg",  // Savings group's open cash box, Ayalagaya, 23 Sep 2026
    arriOpening: L + "1yOUK-vAka.jpg", // Officials and residents at an Arri water point, 4 Jan 2025
    arriCrowd: L + "112-A8-cA3.jpg",   // Arri residents at the inauguration, 4 Jan 2025
    arriPoint: L + "1z0whbM-4o.jpg",   // New water point in Arri, 4 Jan 2025
    arriPipes: L + "12eppST2zc.jpg",   // Residents carrying pipes uphill for the expansion, Jun 2026
    playTires: L + "1oALpqWCoD.jpg",   // Playground, painted tires, Dareda Kati Primary, 8 Jun 2026
    playWall: L + "1Xwhtxek3A.jpg",    // Playground, wall of pipes and funnels, 8 Jun 2026
    playAll: L + "12pml9JyOg.jpg",     // Playground, circle walk and seesaw, 8 Jun 2026
  };

  function post(o) {
    return Object.assign({
      channels: ["Instagram"], style: "karimu", language: "en-US", link: "n/a — Link in bio",
      images: [], flagged: false, batch: "2026-12-28",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    // ================================================= Karimu Talks
    post({
      id: "w261228-1", pillar: "Karimu Talks", format: "Single Image", kformat: "single", size: "feed", flagged: true,
      title: "Karimu Talks: Catherine Christopher and the Health Team", funnelStage: "Trust", persona: "Global Citizen, Compassionate Contributor", program: "Health — WHO interventions",
      copy: `Meet Catherine Christopher, from Karimu's Health team in Tanzania. 🩺

Behind this smile is a long checklist: the World Health Organization interventions that apply in our communities.

In Ayalagaya and Arri, Karimu expects to enter 2027 with all but two of them completed or in execution. Most are under way in Dabil too, from tuberculosis to safer pregnancies.

What would you ask someone who works on community health? Tell us below, and follow along.`,
      cta: "Leave a question and follow",
      hashtags: ["#Karimu", "#KarimuTalks", "#Tanzania", "#CommunityHealth", "#GlobalHealth", "#CommunityLed", "#Manyara", "#Asante"],
      visual: "Single image 4:5, photo-headline: portrait of Catherine outdoors; headline 'Meet Catherine Christopher.'",
      assets: "New library photo: staff portrait, 9 Apr 2026 (Drive > Karimu: Pictures > Karimu staff).",
      altText: "Portrait of Catherine Christopher, from Karimu's Health team, smiling in front of green trees, arms folded in front, in a patterned blouse.",
      notes: "Oct 2026: Karimu expects to enter 2027 with all but two of the applicable WHO interventions completed or in execution in Ayalagaya and Arri, and most also under way in Dabil [NL Oct-26]. Dabil's list includes the tuberculosis campaign and anaemia, eclampsia and postpartum haemorrhage in pregnancy [NL Jul-26]. Catherine Christopher (Health) is on the named-people list; no words are attributed to Catherine. ⚠ The Drive file of this portrait is named 'CATHERINE MELUDIE': confirm it is the same person, the surname to publish, the current role and consent.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Health", title: "Meet Catherine Christopher.", highlight: "Catherine Christopher.", subtitle: "Karimu's Health team. For 2027: all but two applicable WHO interventions completed or in execution in Ayalagaya and Arri.", photoFile: PH.catherine, photoPosition: "center 20%" }],
      pt: {
        title: "Karimu Talks: Catherine Christopher e a equipe de Saúde",
        copy: `Conheça Catherine Christopher, da equipe de Saúde da Karimu na Tanzânia. 🩺

Por trás deste sorriso há uma longa lista: as intervenções da Organização Mundial da Saúde que se aplicam às nossas comunidades.

Em Ayalagaya e Arri, a Karimu espera entrar em 2027 com todas, menos duas, concluídas ou em execução. A maioria também já está em andamento em Dabil, da tuberculose a gestações mais seguras.

O que você perguntaria a alguém que trabalha com saúde comunitária? Conte nos comentários e acompanhe.`,
        cta: "Deixe uma pergunta e siga",
        hashtags: ["#Karimu", "#KarimuTalks", "#Tanzânia", "#SaúdeComunitária", "#SaúdeGlobal", "#ComunidadeLidera", "#Asante"],
        altText: "Retrato de Catherine Christopher, da equipe de Saúde da Karimu, sorrindo diante de árvores verdes, com uma blusa estampada.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Saúde", title: "Conheça Catherine Christopher.", highlight: "Catherine Christopher.", subtitle: "Equipe de Saúde da Karimu. Para 2027: todas as intervenções aplicáveis da OMS, menos duas, concluídas ou em execução em Ayalagaya e Arri.", photoFile: PH.catherine, photoPosition: "center 20%" }],
      },
    }),

    // ================================================= Karimu Transformed Volunteers
    post({
      id: "w261228-2", pillar: "Karimu Transformed Volunteers", format: "Single Image", kformat: "square", size: "square", flagged: true,
      title: "320+ Water Points, One Volunteer Week", funnelStage: "Attract / Act", persona: "Adventure Philanthropist", program: "Volunteer trips — water point checks",
      copy: `320+ water points. One week. 🚰

In September 2026, about 40 volunteers traveled to Tanzania. One of their jobs: maintenance checks on all 320+ water points across Arri and Ayalagaya.

The taps belong to the community, which looks after them all year. The volunteers were there to look, listen and lend a hand.

You go to check a tap. You come home thinking about the people who depend on it.

Learn more about our volunteer program through the link in bio.`,
      cta: "Learn more about our volunteer program (link in bio)",
      hashtags: ["#Karimu", "#Tanzania", "#Volunteer", "#CleanWater", "#WaterIsLife", "#CommunityLed", "#TransformedVolunteers", "#Asante"],
      visual: "Square 1:1, photo-headline: a resident opens the tap at an Ayalagaya water point while volunteers look on, hills behind; headline '320+ water points. One week.'",
      assets: "New library photo: '2026-09-22-Ayalagaya Ward-Tour-Water Point-06.heic' (Drive > _Edu Birthday Trip Sept 2026 – Organized).",
      altText: "A resident in a red cap opens the tap of a water point in Ayalagaya, Tanzania, while three volunteers look on; green hedges and hills behind.",
      notes: "Brazilian volunteer group, September 2026: about 40 volunteers, one week; maintenance checks on all 320+ water points across Arri and Ayalagaya [NL Oct-26]. The photo is from the 22 Sep 2026 tour of a water point in Ayalagaya; it may not show the maintenance check itself, and the copy does not say it does. ⚠ Confirm consent of the resident and the three volunteers. No 2027 dates in the post (still open with Marianne).",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Volunteers", badgeIcon: "people", eyebrow: "September 2026", title: "320+ water points. One week.", highlight: "One week.", subtitle: "Volunteers checked every one across Arri and Ayalagaya.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      pt: {
        title: "Mais de 320 pontos de água, uma semana de voluntariado",
        copy: `Mais de 320 pontos de água. Uma semana. 🚰

Em setembro de 2026, cerca de 40 voluntários viajaram à Tanzânia. Uma das tarefas: verificar a manutenção de todos os mais de 320 pontos de água de Arri e Ayalagaya.

As torneiras são da comunidade, que cuida delas o ano todo. Os voluntários foram olhar, ouvir e ajudar.

Você vai verificar uma torneira. Volta para casa pensando em quem depende dela.

Saiba mais sobre o nosso programa de voluntariado pelo link na bio.`,
        cta: "Saiba mais sobre o programa de voluntariado (link na bio)",
        hashtags: ["#Karimu", "#Tanzânia", "#Voluntariado", "#ÁguaLimpa", "#ÁguaÉVida", "#ComunidadeLidera", "#Asante"],
        altText: "Um morador de gorro vermelho abre a torneira de um ponto de água em Ayalagaya, na Tanzânia, enquanto três voluntários observam; cercas vivas e montanhas ao fundo.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Voluntários", badgeIcon: "people", eyebrow: "Setembro de 2026", title: "Mais de 320 pontos de água. Uma semana.", highlight: "Uma semana.", subtitle: "Voluntários verificaram todos, em Arri e Ayalagaya.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      },
    }),

    // ================================================= Shorts & Reels
    post({
      id: "w261228-3", pillar: "Shorts & Reels", format: "Reel", kformat: "reel-cover", size: "story", flagged: true,
      title: "Reel: One Box. Everyone Watches.", funnelStage: "Attract", persona: "Global Citizen, Compassionate Contributor", program: "Financial services — savings groups",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 💚

One green box, opened in front of the whole group. This is a savings group meeting in Ayalagaya.

Karimu's loans to savings groups: $99,759 since the program began, 100% repaid on time.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#SavingsGroups", "#FinancialInclusion", "#CommunityLed", "#EndExtremePoverty", "#Reels"],
      visual: "Reel cover 9:16, reel-cover layout: a savings group member at the open green cash box; hook 'One box. Everyone watches.' inside the 4:5 grid crop. The Reel itself is this week's v261228-reel (built, see posts-videos-2026-12-28.js).",
      assets: "Cover: new library photo '2026-09-23-Ayalagaya Ward-Savings Group-10.heic'. Reel video: v261228-reel (Drive > Content Studio – Reels e Shorts, reel-2026-12-28-en/pt.mp4).",
      altText: "A savings group member in a yellow plaid wrap stands at an open green metal box in a classroom in Ayalagaya, Tanzania, with group members seated around.",
      notes: "Financial assistance since the program began: $99,759 to individual savings groups (plus $37,653 to the federation), 100% on-time repayment [NL Jul-26]. Tumaini Joseph's Story (w261214-5) used the same figure two weeks ago; this one shows a real meeting for the first time. The group's name is not in the file name, so it is not given. ⚠ Members are recognizable: confirm consent with the group.",
      slides: [{ layout: "reel-cover", theme: "navy", title: "One box. Everyone watches.", highlight: "Everyone watches.", subtitle: "Inside a savings group meeting in Ayalagaya.", photoFile: PH.savingsBox, photoPosition: "56% center" }],
      pt: {
        title: "Reel: uma caixa, todos acompanham",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 💚

Uma caixa verde, aberta diante de todo o grupo. Esta é uma reunião de um grupo de poupança em Ayalagaya.

Empréstimos da Karimu aos grupos de poupança: US$ 99.759 desde o início do programa, 100% pagos em dia.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#GruposDePoupança", "#InclusãoFinanceira", "#ComunidadeLidera", "#Reels"],
        altText: "Um integrante do grupo de poupança, com um manto xadrez amarelo, está diante de uma caixa verde de metal aberta numa sala de aula em Ayalagaya, na Tanzânia, com o grupo sentado em volta.",
        slides: [{ layout: "reel-cover", theme: "navy", title: "Uma caixa. Todos acompanham.", highlight: "Todos acompanham.", subtitle: "Por dentro de uma reunião de grupo de poupança em Ayalagaya.", photoFile: PH.savingsBox, photoPosition: "56% center" }],
      },
    }),

    // ================================================= Institutional & Special Dates (Jan 4)
    post({
      id: "w261228-4", pillar: "Institutional & Special Dates", format: "Carousel", kformat: "carousel", size: "feed", flagged: true,
      title: "January 4: Two Years Since Arri's Water Inauguration", funnelStage: "Trust", persona: "Compassionate Contributor, Philanthropic Investor", program: "Water — Arri anniversary",
      copy: `Two years ago today, Arri celebrated its water. 💧

On January 4, 2025, residents gathered to inaugurate a water system for 20,000+ people. The community had put in labor worth 128 million Tanzanian shillings.

They didn't stop there. In 2026, residents dug trenches and carried pipes uphill by hand for the expansion. Now in testing, it brings almost fivefold more water into the system.

Happy anniversary, Arri. Share this with someone who believes in community-led work.`,
      cta: "Share this post",
      hashtags: ["#Karimu", "#Tanzania", "#Arri", "#WaterIsLife", "#CleanWater", "#CommunityLed", "#Manyara", "#Asante"],
      visual: "Carousel 4:5, 5 slides: cover (inauguration at a new water point, Jan 4, 2025) → photo-text: residents at the ceremony, community labor → timeline 2025 → 2026 → stats with the new water point: what Arri's Water Committee looks after → CTA with residents carrying pipes.",
      assets: "New library photos: Arri water inauguration, 4 Jan 2025 (files 03, 07 and 08, Drive > Karimu: Pictures). Already in the library: residents carrying pipes, June 2026.",
      altText: "Carousel: officials and residents at a new blue water point in Arri on January 4, 2025; Arri residents gathered at the ceremony; a timeline of the water system from 2025 to 2026; 211 water points, 11 tanks and 139.2 km of pipes; residents carrying pipes uphill.",
      notes: "Publish on Monday, January 4, 2027 (the copy says 'two years ago today'; change it if published on another day). Inaugurated January 4, 2025 with Tanzania's Minister of State for Planning and Investment; 20,000+ residents benefit; community contribution 128 million TZS [SC], date and 'through labor' confirmed in Nelson Mattos's January 2025 email (Drive). Expansion work completed, in testing, almost fivefold more water into the system [NL Oct-26]; trenching and carrying pipes by hand [NL Jul-26]. Arri Water Committee maintains 211 water points, 11 tanks, 139.2 km of underground pipes (2024) [AR24]. Left out on purpose: '132 km of trenches' (still open in the facts file) and the '400 meters' in the 2025 email (retired; the standard is 500 m). ⚠ Government officials are recognizable in the cover photo: the team should approve showing them. Residents' consent as usual. The water point plaque on slide 4 shows the names of the people it honors: confirm that is fine.",
      slides: [
        { layout: "cover", badge: "Two years on", eyebrow: "Arri · January 4", title: "Two years of celebrating water.", highlight: "celebrating water.", subtitle: "On January 4, 2025, Arri inaugurated its community water system.", photoFile: PH.arriOpening, photoPosition: "42% center" },
        { layout: "photo-text", theme: "blue", eyebrow: "The community", title: "Built by Arri. For Arri.", highlight: "For Arri.", body: "20,000+ residents benefit. The community put in labor worth **128 million Tanzanian shillings**.", photoFile: PH.arriCrowd, photoPosition: "center 35%" },
        { layout: "timeline", theme: "navy", eyebrow: "Since then", title: "They kept building.", highlight: "kept building.", items: [
          { year: "2025", title: "The system is inaugurated", sub: "January 4, with residents and government leaders" },
          { year: "2026", title: "Residents expand it by hand", sub: "Digging trenches and carrying pipes uphill" },
          { year: "Now", title: "Almost fivefold more water into the system", sub: "Expansion completed and in testing (October 2026)" },
        ], footer: "Residents did the digging.", footerIcon: "drop" },
        { layout: "stats", theme: "white", eyebrow: "Who looks after it", title: "Arri's own Water Committee.", highlight: "Water Committee.", photoFile: PH.arriPoint, photoPosition: "center 10%", stats: [
          { value: "211", label: "water points maintained (2024)" },
          { value: "11", label: "water tanks" },
          { value: "139.2 km", label: "of underground pipes" },
          { value: "Free", label: "clean water for all households" },
        ] },
        { layout: "cta", theme: "blue", eyebrow: "Happy anniversary, Arri", title: "Water by the community. Pass it on.", highlight: "Pass it on.", photoFile: PH.arriPipes, photoPosition: "center 70%", actions: [
          { icon: "share", title: "Share", text: "Send this to someone who believes in community-led work." },
          { icon: "heart", title: "Follow Karimu", text: "See what Arri builds next." },
        ] },
      ],
      pt: {
        title: "4 de janeiro: dois anos da inauguração da água de Arri",
        copy: `Há dois anos, Arri celebrava a sua água. 💧

Em 4 de janeiro de 2025, moradores se reuniram para inaugurar um sistema de água para mais de 20.000 pessoas. A comunidade contribuiu com trabalho no valor de 128 milhões de xelins tanzanianos.

E não parou aí. Em 2026, moradores cavaram valas e carregaram canos morro acima, à mão, para a ampliação. Agora em testes, ela leva quase cinco vezes mais água ao sistema.

Feliz aniversário, Arri. Compartilhe com quem acredita no trabalho liderado pela comunidade.`,
        cta: "Compartilhe este post",
        hashtags: ["#Karimu", "#Tanzânia", "#Arri", "#ÁguaÉVida", "#ÁguaLimpa", "#ComunidadeLidera", "#Asante"],
        altText: "Carrossel: autoridades e moradores num novo ponto de água azul em Arri, em 4 de janeiro de 2025; moradores de Arri reunidos na cerimônia; uma linha do tempo do sistema de água de 2025 a 2026; 211 pontos de água, 11 tanques e 139,2 km de canos; moradores carregando canos morro acima.",
        slides: [
          { layout: "cover", badge: "Dois anos depois", eyebrow: "Arri · 4 de janeiro", title: "Dois anos celebrando a água.", highlight: "celebrando a água.", subtitle: "Em 4 de janeiro de 2025, Arri inaugurou seu sistema comunitário de água.", photoFile: PH.arriOpening, photoPosition: "42% center" },
          { layout: "photo-text", theme: "blue", eyebrow: "A comunidade", title: "Feito por Arri. Para Arri.", highlight: "Para Arri.", body: "Mais de 20.000 moradores se beneficiam. A comunidade contribuiu com trabalho no valor de **128 milhões de xelins tanzanianos**.", photoFile: PH.arriCrowd, photoPosition: "center 35%" },
          { layout: "timeline", theme: "navy", eyebrow: "Desde então", title: "Eles continuaram construindo.", highlight: "continuaram construindo.", items: [
            { year: "2025", title: "O sistema é inaugurado", sub: "4 de janeiro, com moradores e autoridades" },
            { year: "2026", title: "Moradores fazem a ampliação à mão", sub: "Cavando valas e carregando canos morro acima" },
            { year: "Hoje", title: "Quase cinco vezes mais água no sistema", sub: "Ampliação concluída e em testes (outubro de 2026)" },
          ], footer: "Quem cavou foram os moradores.", footerIcon: "drop" },
          { layout: "stats", theme: "white", eyebrow: "Quem cuida", title: "O Comitê de Água de Arri.", highlight: "Comitê de Água", photoFile: PH.arriPoint, photoPosition: "center 10%", stats: [
            { value: "211", label: "pontos de água mantidos (2024)" },
            { value: "11", label: "tanques de água" },
            { value: "139,2 km", label: "de canos subterrâneos" },
            { value: "Grátis", label: "água limpa para todas as famílias" },
          ] },
          { layout: "cta", theme: "blue", eyebrow: "Feliz aniversário, Arri", title: "Água feita pela comunidade. Passe adiante.", highlight: "Passe adiante.", photoFile: PH.arriPipes, photoPosition: "center 70%", actions: [
            { icon: "share", title: "Compartilhe", text: "Mande para quem acredita no trabalho liderado pela comunidade." },
            { icon: "heart", title: "Siga a Karimu", text: "Veja o que Arri vai construir a seguir." },
          ] },
        ],
      },
    }),

    // ================================================= Karimu Impact Stories
    post({
      id: "w261228-5", pillar: "Karimu Impact Stories", format: "Carousel", kformat: "carousel", size: "feed", flagged: true,
      title: "Dareda Kati Primary: A Playground for Every Child", funnelStage: "Trust", persona: "Compassionate Contributor, Community Builder", program: "Education — inclusion, playground at Dareda Kati Primary",
      copy: `Old tires. Pots and pans. Pipes. 🎨

At Dareda Kati Primary School, they became a playground designed for children with disabilities, completed in 2026 after a campaign by volunteer Jakob Rittel.

Hopscotch, seesaw, circle walk, tire balance: every game builds physical skills while the children play.

In Ayalagaya, close to 90% of children reach high school. School belongs to every child, and so does play.

Follow along for more from Ayalagaya.`,
      cta: "Follow along",
      hashtags: ["#Karimu", "#Tanzania", "#InclusiveEducation", "#Playground", "#DisabilityInclusion", "#CommunityLed", "#ImpactStories", "#Asante"],
      visual: "Carousel 4:5, 4 slides: cover (painted tires) → photo-text: the play wall of pipes and funnels → numbered: the four games → CTA with the whole playground.",
      assets: "New library photos: '2026-06-08-Ayalagaya-Playground … Completed Project' (6), (11), (21) and (8, spare) (Drive > Karimu: Pictures).",
      altText: "Carousel: brightly painted tires half-buried in sand at the Dareda Kati Primary School playground; a play wall of pipes and funnels on painted wood; the four games; the whole playground with a painted circle walk.",
      notes: "Playground for children with disabilities at Dareda Kati Primary: completed and in use; children build physical skills while playing (hopscotch, seesaw, circle walk, tyre balance) [NL Jul-26]. Added through volunteer Jakob Rittel's campaign [SC]; on the named-people list. Close to 90% of children reach high school, Ayalagaya [NL Jul-26]; the copy does not claim the playground caused it. No children in any photo. ⚠ Confirm Jakob Rittel is happy to be named.",
      slides: [
        { layout: "cover", badge: "Inclusion", eyebrow: "Dareda Kati Primary · Ayalagaya", title: "A playground for every child.", highlight: "for every child.", subtitle: "Designed for children with disabilities. Completed in 2026.", photoFile: PH.playTires, photoPosition: "center 60%" },
        { layout: "photo-text", theme: "purple", eyebrow: "Made from", title: "Tires. Pots. Pipes.", highlight: "Pipes.", body: "Everyday materials, bright paint and a campaign by volunteer **Jakob Rittel**.", photoFile: PH.playWall, photoPosition: "center 45%" },
        { layout: "numbered", theme: "white", eyebrow: "Skills through play", title: "Four games. Stronger bodies.", highlight: "Stronger bodies.", items: [
          { title: "Hopscotch", text: "One square at a time." },
          { title: "Seesaw", text: "It takes two." },
          { title: "Circle walk", text: "Follow the painted path, round and round." },
          { title: "Tire balance", text: "Step, balance, step again." },
        ] },
        { layout: "cta", theme: "blue", eyebrow: "Ayalagaya, Tanzania", title: "School is for everyone. So is play.", highlight: "So is play.", photoFile: PH.playAll, photoPosition: "center 75%", actions: [
          { icon: "heart", title: "Follow Karimu", text: "Close to 90% of Ayalagaya's children reach high school. See how." },
          { icon: "share", title: "Share", text: "Send this to a teacher who believes in inclusion." },
        ] },
      ],
      pt: {
        title: "Dareda Kati Primary: um parquinho para todas as crianças",
        copy: `Pneus velhos. Panelas. Canos. 🎨

Na Dareda Kati Primary School, eles viraram um parquinho pensado para crianças com deficiência, concluído em 2026 depois de uma campanha de Jakob Rittel, do voluntariado da Karimu.

Amarelinha, gangorra, caminho circular, equilíbrio nos pneus: cada brincadeira desenvolve habilidades físicas enquanto as crianças se divertem.

Em Ayalagaya, perto de 90% das crianças chegam ao ensino médio. A escola é de todas as crianças, e brincar também.

Acompanhe para ver mais de Ayalagaya.`,
        cta: "Acompanhe",
        hashtags: ["#Karimu", "#Tanzânia", "#EducaçãoInclusiva", "#Parquinho", "#Inclusão", "#ComunidadeLidera", "#Asante"],
        altText: "Carrossel: pneus pintados de cores vivas, meio enterrados na areia, no parquinho da Dareda Kati Primary School; um painel de brincar com canos e funis sobre madeira pintada; as quatro brincadeiras; o parquinho inteiro com um caminho circular pintado.",
        slides: [
          { layout: "cover", badge: "Inclusão", eyebrow: "Dareda Kati Primary · Ayalagaya", title: "Um parquinho para todas as crianças.", highlight: "para todas as crianças.", subtitle: "Pensado para crianças com deficiência. Concluído em 2026.", photoFile: PH.playTires, photoPosition: "center 60%" },
          { layout: "photo-text", theme: "purple", eyebrow: "Feito de", title: "Pneus. Panelas. Canos.", highlight: "Canos.", body: "Materiais do dia a dia, tinta colorida e uma campanha de **Jakob Rittel**, do voluntariado da Karimu.", photoFile: PH.playWall, photoPosition: "center 45%" },
          { layout: "numbered", theme: "white", eyebrow: "Aprender brincando", title: "Quatro jogos. Mais força.", highlight: "Mais força.", items: [
            { title: "Amarelinha", text: "Um quadrado de cada vez." },
            { title: "Gangorra", text: "Só funciona a dois." },
            { title: "Caminho circular", text: "Seguir o traço pintado, volta após volta." },
            { title: "Equilíbrio nos pneus", text: "Um passo, equilíbrio, outro passo." },
          ] },
          { layout: "cta", theme: "blue", eyebrow: "Ayalagaya, Tanzânia", title: "A escola é de todos. Brincar também.", highlight: "Brincar também.", photoFile: PH.playAll, photoPosition: "center 75%", actions: [
            { icon: "heart", title: "Siga a Karimu", text: "Perto de 90% das crianças de Ayalagaya chegam ao ensino médio. Veja como." },
            { icon: "share", title: "Compartilhe", text: "Mande para quem ensina e acredita na inclusão." },
          ] },
        ],
      },
    }),
  ];

  // ---- The same posts on the other platforms: same facts, own format and
  // copy (knowledge/06-channel-playbooks.md → "Cross-platform set").
  const SITE = "https://karimufoundation.org";
  const LI_IMG = { kformat: "landscape", size: "landscape", format: "Single image (1200×628)", link: SITE };
  const YT_IMG = { kformat: "square", size: "square", format: "Community post (image)", link: SITE };
  const FB_CAR = { kformat: "carousel", size: "feed", format: "Carousel (multi-image post)", link: SITE };
  const LI_CAR = { kformat: "carousel", size: "feed", format: "Document carousel (PDF of the slides)", link: SITE };
  const v = (base, en, pt) => Object.assign({}, base, en, { versions: { "pt-BR": pt } });

  const PLATFORM_VERSIONS = {
    "w261228-1": {
      Facebook: v({ kformat: "single", size: "feed", format: "Single image", link: SITE }, {
        title: "Karimu Talks: Catherine Christopher and the Health Team",
        copy: `Meet Catherine Christopher, from Karimu's Health team in Tanzania. 🩺

The team works through a long checklist: the World Health Organization interventions that apply in our communities. In Ayalagaya and Arri, Karimu expects to enter 2027 with all but two of them completed or in execution, and most are also under way in Dabil, the newest ward.

In Dabil that means a tuberculosis campaign, HPV vaccination for all girls, and care for anemia and pre-eclampsia in pregnancy.

What would you ask someone who works on community health? Leave a question in the comments, and read more at ${SITE}`,
        cta: "Leave a question", hashtags: ["#KarimuTalks", "#CommunityHealth", "#Tanzania"],
        altText: "Portrait of Catherine Christopher, from Karimu's Health team, smiling in front of green trees.",
      }, {
        title: "Karimu Talks: Catherine Christopher e a equipe de Saúde",
        copy: `Conheça Catherine Christopher, da equipe de Saúde da Karimu na Tanzânia. 🩺

A equipe segue uma longa lista: as intervenções da Organização Mundial da Saúde que se aplicam às nossas comunidades. Em Ayalagaya e Arri, a Karimu espera entrar em 2027 com todas, menos duas, concluídas ou em execução, e a maioria também já está em andamento em Dabil, o distrito mais novo.

Em Dabil, isso inclui uma campanha contra a tuberculose, vacinação contra o HPV para todas as meninas e cuidado com anemia e pré-eclâmpsia na gravidez.

O que você perguntaria a alguém que trabalha com saúde comunitária? Deixe sua pergunta nos comentários e saiba mais em ${SITE}`,
        cta: "Deixe uma pergunta", hashtags: ["#KarimuTalks", "#SaúdeComunitária", "#Tanzânia"],
        altText: "Retrato de Catherine Christopher, da equipe de Saúde da Karimu, sorrindo diante de árvores verdes.",
      }),
      LinkedIn: v(LI_IMG, {
        title: "Karimu Talks: Catherine Christopher and the Health Team",
        copy: `All but two.

That is how many of the applicable WHO health interventions Karimu expects to have completed or in execution in Ayalagaya and Arri, Tanzania, as 2027 begins. Most are also under way in Dabil, the newest ward.

Catherine Christopher is part of the Health team doing this work. The method is deliberately unglamorous: take the WHO list, keep what applies locally, and work through it ward by ward, instead of inventing a new program each year.

In your field, where does following a proven checklist beat innovating?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#GlobalHealth", "#PublicHealth", "#Tanzania", "#SocialImpact", "#InternationalDevelopment"],
        altText: "Portrait of Catherine Christopher, from Karimu's Health team, with the headline 'Meet Catherine Christopher.'",
        slides: [{ layout: "photo-headline", theme: "navy", eyebrow: "Karimu Talks · Health", title: "Meet Catherine Christopher.", highlight: "Catherine Christopher.", subtitle: "Entering 2027: all but two applicable WHO interventions completed or in execution in Ayalagaya and Arri.", photoFile: PH.catherine, photoPosition: "center 20%" }],
      }, {
        title: "Karimu Talks: Catherine Christopher e a equipe de Saúde",
        copy: `Todas, menos duas.

É o que a Karimu espera ter, entre as intervenções de saúde aplicáveis da OMS, concluído ou em execução em Ayalagaya e Arri, na Tanzânia, no começo de 2027. A maioria também está em andamento em Dabil, o distrito mais novo.

Catherine Christopher faz parte da equipe de Saúde que realiza esse trabalho. O método é simples de propósito: pegar a lista da OMS, manter o que se aplica ao lugar e avançar distrito por distrito, em vez de inventar um programa novo a cada ano.

Na sua área, quando seguir uma lista comprovada vale mais do que inovar?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#SaúdeGlobal", "#SaúdePública", "#Tanzânia", "#ImpactoSocial", "#DesenvolvimentoInternacional"],
        altText: "Retrato de Catherine Christopher, da equipe de Saúde da Karimu, com o título 'Conheça Catherine Christopher.'",
        slides: [{ layout: "photo-headline", theme: "navy", eyebrow: "Karimu Talks · Saúde", title: "Conheça Catherine Christopher.", highlight: "Catherine Christopher.", subtitle: "Para 2027: todas as intervenções aplicáveis da OMS, menos duas, concluídas ou em execução em Ayalagaya e Arri.", photoFile: PH.catherine, photoPosition: "center 20%" }],
      }),
      YouTube: v(YT_IMG, {
        title: "Karimu Talks: Catherine Christopher and the Health Team",
        copy: `Meet Catherine Christopher, from Karimu's Health team in Tanzania. Entering 2027, the plan is to have all but two of the applicable WHO interventions completed or in execution in Ayalagaya and Arri. What should we ask Catherine? Tell us below, and subscribe for more Karimu Talks.`,
        cta: "Subscribe", hashtags: ["#KarimuTalks", "#Tanzania"],
        altText: "Portrait of Catherine Christopher with the headline 'What would you ask Catherine?'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Health", title: "What would you ask Catherine?", highlight: "ask Catherine?", subtitle: "Catherine Christopher, Karimu's Health team.", photoFile: PH.catherine, photoPosition: "center 12%" }],
      }, {
        title: "Karimu Talks: Catherine Christopher e a equipe de Saúde",
        copy: `Conheça Catherine Christopher, da equipe de Saúde da Karimu na Tanzânia. O plano para o começo de 2027: todas as intervenções aplicáveis da OMS, menos duas, concluídas ou em execução em Ayalagaya e Arri. O que devemos perguntar? Conte abaixo e inscreva-se para ver mais Karimu Talks.`,
        cta: "Inscreva-se", hashtags: ["#KarimuTalks", "#Tanzânia"],
        altText: "Retrato de Catherine Christopher com o título 'O que você perguntaria a Catherine?'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Saúde", title: "O que você perguntaria a Catherine?", highlight: "a Catherine?", subtitle: "Catherine Christopher, equipe de Saúde da Karimu.", photoFile: PH.catherine, photoPosition: "center 12%" }],
      }),
    },

    "w261228-2": {
      Facebook: v({ kformat: "square", size: "square", format: "Single image", link: SITE }, {
        title: "320+ Water Points, One Volunteer Week",
        copy: `320+ water points. One week. 🚰

In September 2026, about 40 volunteers spent a week in Tanzania. Between teaching, building and painting, they carried out maintenance checks on all 320+ water points across Arri and Ayalagaya.

The local Water Committees look after these taps all year. For a volunteer, going from one to the next shows what clean water close to home really means.

Curious about joining a trip? Read more at ${SITE}`,
        cta: "Learn more about our volunteer program", hashtags: ["#Volunteer", "#CleanWater", "#Tanzania"],
        altText: "A resident opens the tap of a water point in Ayalagaya, Tanzania, while three volunteers look on.",
      }, {
        title: "Mais de 320 pontos de água, uma semana de voluntariado",
        copy: `Mais de 320 pontos de água. Uma semana. 🚰

Em setembro de 2026, cerca de 40 voluntários passaram uma semana na Tanzânia. Entre aulas, obras e pinturas, verificaram a manutenção de todos os mais de 320 pontos de água de Arri e Ayalagaya.

Os Comitês de Água locais cuidam dessas torneiras o ano todo. Para quem é voluntário, ir de uma até a outra mostra o que significa de verdade ter água limpa perto de casa.

Quer saber como participar de uma viagem? Saiba mais em ${SITE}`,
        cta: "Saiba mais sobre o programa de voluntariado", hashtags: ["#Voluntariado", "#ÁguaLimpa", "#Tanzânia"],
        altText: "Um morador abre a torneira de um ponto de água em Ayalagaya, na Tanzânia, enquanto três voluntários observam.",
      }),
      LinkedIn: v(LI_IMG, {
        title: "320+ Water Points, One Volunteer Week",
        copy: `320+ water points checked in a single week.

In September 2026, about 40 volunteers joined Karimu in Tanzania and carried out maintenance checks on every water point across Arri and Ayalagaya.

The unusual part: the volunteers are not the maintenance plan. Community Water Committees run the systems all year. A full check by outside eyes supports the people already doing the job, instead of replacing them.

That is a useful test for any volunteer program: does it add to local ownership, or stand in for it?

How does your organization design volunteering that lasts?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#CorporateVolunteering", "#WASH", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "A resident opens the tap of a water point in Ayalagaya while volunteers look on, with the headline '320+ water points. One week.'",
        slides: [{ layout: "photo-headline", theme: "navy", eyebrow: "Volunteers · September 2026", title: "320+ water points. One week.", highlight: "One week.", subtitle: "Every one checked, across Arri and Ayalagaya.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      }, {
        title: "Mais de 320 pontos de água, uma semana de voluntariado",
        copy: `Mais de 320 pontos de água verificados numa única semana.

Em setembro de 2026, cerca de 40 voluntários se juntaram à Karimu na Tanzânia e verificaram a manutenção de cada ponto de água de Arri e Ayalagaya.

O detalhe: os voluntários não são o plano de manutenção. Comitês de Água da comunidade operam os sistemas o ano todo. Uma verificação completa, com um olhar de fora, apoia quem já faz o trabalho, em vez de substituir.

É um bom teste para qualquer programa de voluntariado: ele soma à liderança local ou ocupa o lugar dela?

Como a sua organização cria um voluntariado que dura?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#VoluntariadoCorporativo", "#ÁguaESaneamento", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
        altText: "Um morador abre a torneira de um ponto de água em Ayalagaya enquanto voluntários observam, com o título 'Mais de 320 pontos de água. Uma semana.'",
        slides: [{ layout: "photo-headline", theme: "navy", eyebrow: "Voluntários · setembro de 2026", title: "Mais de 320 pontos de água. Uma semana.", highlight: "Uma semana.", subtitle: "Todos verificados, em Arri e Ayalagaya.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      }),
      YouTube: v(YT_IMG, {
        title: "320+ Water Points, One Volunteer Week",
        copy: `How long does it take to check 320+ water points? About 40 volunteers did it in one week, across Arri and Ayalagaya, Tanzania, in September 2026. Would you have joined them? Tell us below, and subscribe to see more from the trip.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Volunteer"],
        altText: "A resident opens the tap of a water point in Ayalagaya while volunteers look on, with the headline 'Would you check 320+ taps?'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Volunteers", badgeIcon: "people", eyebrow: "September 2026", title: "Would you check 320+ taps?", highlight: "320+ taps?", subtitle: "About 40 volunteers did, in one week.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      }, {
        title: "Mais de 320 pontos de água, uma semana de voluntariado",
        copy: `Quanto tempo leva para verificar mais de 320 pontos de água? Cerca de 40 voluntários fizeram isso em uma semana, em Arri e Ayalagaya, na Tanzânia, em setembro de 2026. Você iria com eles? Conte abaixo e inscreva-se para ver mais da viagem.`,
        cta: "Inscreva-se", hashtags: ["#Karimu", "#Voluntariado"],
        altText: "Um morador abre a torneira de um ponto de água em Ayalagaya enquanto voluntários observam, com o título 'Você verificaria mais de 320 torneiras?'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Voluntários", badgeIcon: "people", eyebrow: "Setembro de 2026", title: "Você verificaria mais de 320 torneiras?", highlight: "mais de 320 torneiras?", subtitle: "Cerca de 40 voluntários verificaram, em uma semana.", photoFile: PH.waterCheck, photoPosition: "72% center" }],
      }),
    },

    "w261228-3": {
      Facebook: v({ kformat: "reel-cover", size: "story", format: "Reel", link: SITE }, {
        title: "Reel: One Box. Everyone Watches.",
        copy: `One green box. Everyone watches it open. 💚

This is a savings group meeting in Ayalagaya, Tanzania, in September 2026. Members save together, borrow from the group and keep the records in the open.

It works: Karimu has lent $99,759 to savings groups since the program began, and 100% of it was repaid on time.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#SavingsGroups", "#Tanzania", "#CommunityLed"],
        altText: "A savings group member stands at an open green metal box in a classroom in Ayalagaya, with the group seated around.",
      }, {
        title: "Reel: uma caixa, todos acompanham",
        copy: `Uma caixa verde. Todos acompanham a abertura. 💚

Esta é uma reunião de um grupo de poupança em Ayalagaya, na Tanzânia, em setembro de 2026. Os integrantes poupam juntos, pegam empréstimos do grupo e mantêm os registros às claras.

Funciona: a Karimu já emprestou US$ 99.759 a grupos de poupança desde o início do programa, e 100% foi pago em dia.

Assista, compartilhe e saiba mais em ${SITE}`,
        cta: "Assista e compartilhe", hashtags: ["#GruposDePoupança", "#Tanzânia", "#ComunidadeLidera"],
        altText: "Um integrante do grupo de poupança diante de uma caixa verde de metal aberta numa sala de aula em Ayalagaya, com o grupo sentado em volta.",
      }),
      LinkedIn: v({ kformat: "reel-cover", size: "story", format: "Native video", link: SITE }, {
        title: "One Box. Everyone Watches.",
        copy: `100% repaid on time.

That is the record on the $99,759 Karimu has lent to savings groups in rural Tanzania since the program began. Across the country, 10% of savings-group loans go unrepaid.

This video shows part of the reason: at a meeting in Ayalagaya, the group's box is opened with everyone in the room. Transparency here is not a policy document. It is something every member can see.

Where could your organization make transparency this visible?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#FinancialInclusion", "#Microfinance", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "Video: a savings group opens its cash box in front of members in Ayalagaya, Tanzania.",
      }, {
        title: "Uma caixa. Todos acompanham.",
        copy: `100% pago em dia.

Esse é o histórico dos US$ 99.759 que a Karimu emprestou a grupos de poupança na Tanzânia rural desde o início do programa. No país, 10% dos empréstimos de grupos de poupança não são pagos.

Este vídeo mostra parte do motivo: numa reunião em Ayalagaya, a caixa do grupo é aberta com todos na sala. Transparência, aqui, não é um documento. É algo que cada integrante pode ver.

Onde a sua organização poderia tornar a transparência tão visível?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#InclusãoFinanceira", "#Microfinanças", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
        altText: "Vídeo: um grupo de poupança abre sua caixa diante dos integrantes em Ayalagaya, na Tanzânia.",
      }),
      YouTube: v({ kformat: "reel-cover", size: "story", format: "Short", link: SITE }, {
        title: "One box, 100% repaid on time #Shorts",
        copy: `A savings group in Ayalagaya, Tanzania, opens its box with everyone in the room. Karimu's loans to savings groups: $99,759 since the program began, 100% repaid on time.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"],
        altText: "A savings group member at an open green box in Ayalagaya, Tanzania.",
      }, {
        title: "Uma caixa, 100% pago em dia #Shorts",
        copy: `Um grupo de poupança em Ayalagaya, na Tanzânia, abre sua caixa com todos na sala. Empréstimos da Karimu aos grupos: US$ 99.759 desde o início do programa, 100% pagos em dia.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"],
        altText: "Um integrante do grupo de poupança diante de uma caixa verde aberta em Ayalagaya, na Tanzânia.",
      }),
    },

    "w261228-4": {
      Facebook: v(FB_CAR, {
        title: "January 4: Two Years Since Arri's Water Inauguration",
        copy: `Two years ago today, Arri celebrated its water. 💧

On January 4, 2025, residents and government leaders inaugurated a community water system for 20,000+ people. Residents had put in labor worth 128 million Tanzanian shillings to make it happen.

They kept going. In 2026, people in Arri dug trenches and carried pipes uphill by hand to expand the system. The work is completed and in testing, bringing almost fivefold more water in.

And Arri's own Water Committee looks after it: 211 water points, 11 tanks and 139.2 km of underground pipes (2024).

Happy anniversary, Arri! Share this with a friend, and read more at ${SITE}`,
        cta: "Share this post", hashtags: ["#CleanWater", "#Tanzania", "#CommunityLed"],
        altText: "Carousel: the inauguration of the Arri water system on January 4, 2025, residents at the ceremony, a timeline to 2026, figures from the Water Committee, and residents carrying pipes uphill.",
      }, {
        title: "4 de janeiro: dois anos da inauguração da água de Arri",
        copy: `Há dois anos, Arri celebrava a sua água. 💧

Em 4 de janeiro de 2025, moradores e autoridades inauguraram um sistema comunitário de água para mais de 20.000 pessoas. Para isso, os moradores contribuíram com trabalho no valor de 128 milhões de xelins tanzanianos.

E continuaram. Em 2026, a população de Arri cavou valas e carregou canos morro acima, à mão, para ampliar o sistema. A obra está concluída e em testes, levando quase cinco vezes mais água ao sistema.

E quem cuida de tudo é o Comitê de Água de Arri: 211 pontos de água, 11 tanques e 139,2 km de canos subterrâneos (2024).

Feliz aniversário, Arri! Compartilhe e saiba mais em ${SITE}`,
        cta: "Compartilhe este post", hashtags: ["#ÁguaLimpa", "#Tanzânia", "#ComunidadeLidera"],
        altText: "Carrossel: a inauguração do sistema de água de Arri em 4 de janeiro de 2025, moradores na cerimônia, uma linha do tempo até 2026, números do Comitê de Água e moradores carregando canos morro acima.",
      }),
      LinkedIn: v(LI_CAR, {
        title: "January 4: Two Years Since Arri's Water Inauguration",
        copy: `211 water points. 11 tanks. 139.2 km of underground pipes. All maintained by a community committee.

Arri's water system was inaugurated two years ago, on January 4, 2025. Residents contributed labor worth 128 million Tanzanian shillings to the project.

What happened next matters more than the ribbon. In 2026, residents trenched and carried pipes by hand for an expansion that brings almost fivefold more water into the system (completed, now in testing). And in the second quarter of 2026, Arri met the under-30-day goal for resolving maintenance issues.

Infrastructure lasts when the people who use it built it and run it.

What makes projects survive past the opening ceremony?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#WASH", "#InternationalDevelopment", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "Document carousel: two years of the Arri water system, from the January 4, 2025 inauguration to the 2026 expansion, with 211 water points, 11 tanks and 139.2 km of pipes.",
      }, {
        title: "4 de janeiro: dois anos da inauguração da água de Arri",
        copy: `211 pontos de água. 11 tanques. 139,2 km de canos subterrâneos. Tudo mantido por um comitê da comunidade.

O sistema de água de Arri foi inaugurado há dois anos, em 4 de janeiro de 2025. Os moradores contribuíram com trabalho no valor de 128 milhões de xelins tanzanianos.

O que veio depois importa mais do que a fita. Em 2026, moradores cavaram valas e carregaram canos à mão para uma ampliação que leva quase cinco vezes mais água ao sistema (concluída, agora em testes). E, no segundo trimestre de 2026, Arri atingiu a meta de resolver problemas de manutenção em menos de 30 dias.

A infraestrutura dura quando quem usa também construiu e opera.

O que faz um projeto sobreviver depois da inauguração?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#ÁguaESaneamento", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
        altText: "Carrossel em documento: dois anos do sistema de água de Arri, da inauguração em 4 de janeiro de 2025 à ampliação de 2026, com 211 pontos de água, 11 tanques e 139,2 km de canos.",
      }),
      YouTube: v(YT_IMG, {
        title: "January 4: Two Years Since Arri's Water Inauguration",
        copy: `Two years ago today, Arri inaugurated its community water system for 20,000+ residents. In 2026 they expanded it by hand: almost fivefold more water into the system, now in testing. Happy anniversary, Arri! Subscribe to see what the community builds next.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#CleanWater"],
        altText: "Residents of Arri at the inauguration of their water system, with the headline 'Happy anniversary, Arri.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "January 4", badgeIcon: "drop", eyebrow: "Two years of the water system", title: "Happy anniversary, Arri.", highlight: "Arri.", subtitle: "Inaugurated January 4, 2025. Expanded by hand in 2026.", photoFile: PH.arriCrowd, photoPosition: "38% center" }],
      }, {
        title: "4 de janeiro: dois anos da inauguração da água de Arri",
        copy: `Há dois anos, Arri inaugurava seu sistema comunitário de água para mais de 20.000 moradores. Em 2026, eles o ampliaram à mão: quase cinco vezes mais água no sistema, agora em testes. Feliz aniversário, Arri! Inscreva-se para ver o que a comunidade vai construir a seguir.`,
        cta: "Inscreva-se", hashtags: ["#Karimu", "#ÁguaLimpa"],
        altText: "Moradores de Arri na inauguração do seu sistema de água, com o título 'Feliz aniversário, Arri.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "4 de janeiro", badgeIcon: "drop", eyebrow: "Dois anos do sistema de água", title: "Feliz aniversário, Arri.", highlight: "Arri.", subtitle: "Inaugurado em 4 de janeiro de 2025. Ampliado à mão em 2026.", photoFile: PH.arriCrowd, photoPosition: "38% center" }],
      }),
    },

    "w261228-5": {
      Facebook: v(FB_CAR, {
        title: "Dareda Kati Primary: A Playground for Every Child",
        copy: `Old tires. Pots and pans. Pipes. Look what they became. 🎨

At Dareda Kati Primary School in Ayalagaya, Tanzania, there is now a playground designed for children with disabilities. It was completed in 2026, after a campaign by volunteer Jakob Rittel.

There is hopscotch, a seesaw, a painted circle walk and a tire balance course. Each one builds physical skills while the children do what children do best: play.

In Ayalagaya, close to 90% of children reach high school. School belongs to every child, and so does play.

Know a teacher who would love this? Share it, and read more at ${SITE}`,
        cta: "Share this post", hashtags: ["#InclusiveEducation", "#Playground", "#Tanzania"],
        altText: "Carousel: painted tires, a play wall of pipes and funnels, the four games, and the whole playground at Dareda Kati Primary School.",
      }, {
        title: "Dareda Kati Primary: um parquinho para todas as crianças",
        copy: `Pneus velhos. Panelas. Canos. Veja o que eles viraram. 🎨

Na Dareda Kati Primary School, em Ayalagaya, na Tanzânia, agora existe um parquinho pensado para crianças com deficiência. Ele foi concluído em 2026, depois de uma campanha de Jakob Rittel, do voluntariado da Karimu.

Tem amarelinha, gangorra, um caminho circular pintado e um percurso de equilíbrio nos pneus. Cada um desenvolve habilidades físicas enquanto as crianças fazem o que fazem de melhor: brincar.

Em Ayalagaya, perto de 90% das crianças chegam ao ensino médio. A escola é de todas as crianças, e brincar também.

Conhece alguém que ensina e adoraria isto? Compartilhe e saiba mais em ${SITE}`,
        cta: "Compartilhe este post", hashtags: ["#EducaçãoInclusiva", "#Parquinho", "#Tanzânia"],
        altText: "Carrossel: pneus pintados, um painel de brincar com canos e funis, as quatro brincadeiras e o parquinho inteiro da Dareda Kati Primary School.",
      }),
      LinkedIn: v(LI_CAR, {
        title: "Dareda Kati Primary: A Playground for Every Child",
        copy: `Close to 90% of children in Ayalagaya, Tanzania, reach high school. The next question is who "children" includes.

At Dareda Kati Primary School, part of the answer is made of painted tires, pots and pipes: a playground designed for children with disabilities, completed in 2026 after a campaign by volunteer Jakob Rittel.

Hopscotch, seesaw, circle walk, tire balance. Each game builds physical skills.

Inclusion does not have to start with expensive equipment. It starts with designing for the children who are usually left out.

Where have you seen simple design make a school more inclusive?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#InclusiveEducation", "#DisabilityInclusion", "#Tanzania", "#SocialImpact", "#InternationalDevelopment"],
        altText: "Document carousel: a playground for children with disabilities at Dareda Kati Primary School, made from painted tires, pots and pipes.",
      }, {
        title: "Dareda Kati Primary: um parquinho para todas as crianças",
        copy: `Perto de 90% das crianças de Ayalagaya, na Tanzânia, chegam ao ensino médio. A pergunta seguinte é quem está incluído em "crianças".

Na Dareda Kati Primary School, parte da resposta é feita de pneus pintados, panelas e canos: um parquinho pensado para crianças com deficiência, concluído em 2026 depois de uma campanha de Jakob Rittel, do voluntariado da Karimu.

Amarelinha, gangorra, caminho circular, equilíbrio nos pneus. Cada brincadeira desenvolve habilidades físicas.

A inclusão não precisa começar com equipamento caro. Começa ao projetar para as crianças que costumam ficar de fora.

Onde você já viu um projeto simples tornar uma escola mais inclusiva?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#EducaçãoInclusiva", "#Inclusão", "#Tanzânia", "#ImpactoSocial", "#DesenvolvimentoInternacional"],
        altText: "Carrossel em documento: um parquinho para crianças com deficiência na Dareda Kati Primary School, feito de pneus pintados, panelas e canos.",
      }),
      YouTube: v(YT_IMG, {
        title: "Dareda Kati Primary: A Playground for Every Child",
        copy: `Tires, pots and pipes: that's what this playground is made of. It was designed for children with disabilities at Dareda Kati Primary School in Ayalagaya, Tanzania, and completed in 2026. What was your favorite playground game? Tell us below, and subscribe for more stories from Ayalagaya.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#InclusiveEducation"],
        altText: "The play wall of pipes and funnels at the Dareda Kati Primary School playground, with the headline 'A playground for every child.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Inclusion", badgeIcon: "heart", eyebrow: "Dareda Kati Primary", title: "A playground for every child.", highlight: "for every child.", subtitle: "Made of tires, pots and pipes. Completed in 2026.", photoFile: PH.playWall, photoPosition: "center 20%" }],
      }, {
        title: "Dareda Kati Primary: um parquinho para todas as crianças",
        copy: `Pneus, panelas e canos: é disso que este parquinho é feito. Ele foi pensado para crianças com deficiência na Dareda Kati Primary School, em Ayalagaya, na Tanzânia, e concluído em 2026. Qual era a sua brincadeira favorita? Conte abaixo e inscreva-se para ver mais histórias de Ayalagaya.`,
        cta: "Inscreva-se", hashtags: ["#Karimu", "#EducaçãoInclusiva"],
        altText: "O painel de brincar da Dareda Kati Primary School, com o título 'Um parquinho para todas as crianças.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Inclusão", badgeIcon: "heart", eyebrow: "Dareda Kati Primary", title: "Um parquinho para todas as crianças.", highlight: "para todas as crianças.", subtitle: "Feito de pneus, panelas e canos. Concluído em 2026.", photoFile: PH.playWall, photoPosition: "center 20%" }],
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
