// posts-batch-2026-12-14.js — weekly routine, Monday 14 Dec 2026.
// 5 Instagram drafts. Rotation started at Shorts & Reels (next=3): Shorts &
// Reels, Institutional & Special Dates, Newsletter & Channel Push (due: the
// last one, n11/n12, ran on 2026-11-20, more than 3 weeks ago), Karimu Impact
// Stories, Karimu Talks. No special date in the next 14 days besides year-end,
// which last week's "2026 in Numbers" already covered.
// English (primary) + Portuguese, in the Karimu templates, each also on
// Facebook, LinkedIn and YouTube in its own format (PLATFORM_VERSIONS below).
//
// No new COO newsletter or Annual Report this week: every figure is from
// knowledge/07-impact-facts.md (unchanged), with its source tag in `notes`.
// Photos: 4 added to the library this run (Karimu: Pictures, newest folder),
// plus 4 already in it. All posts start as Pending.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const L = "images/library/";
  const PH = {
    dabilAug: L + "1PUR-TOJm8.jpg",   // Dabil Secondary girls' bathrooms at roofing stage, 28 Aug 2026
    dabilDec: L + "1RkqkCTe8_.jpg",   // Dabil Secondary teachers', girls' and boys' bathrooms, 2 Dec 2026
    dabilSink: L + "1hPzhd_dh6.jpg",  // Tiling the handwashing sink, Dabil Secondary bathrooms, 27 Nov 2026
    shau: L + "1-1lY12D2a.jpg",       // Shau explaining the Dabil Secondary bathrooms to a district delegation, 7 Dec 2026
    tumaini: L + "1OZ-7lLU1U.jpg",    // Staff portrait, Tumaini Joseph, 27 Mar 2026
    dabilBlocks: L + "113CjzfuIX.jpg",// Block laying, Dabil Secondary classrooms, 15 Oct 2026
    tsaayoWash: L + "1hXwtE5lXk.jpg", // Handwashing station with step-by-step drawings, Tsaayo Primary (Arri), Sep 2026
  };

  function post(o) {
    return Object.assign({
      channels: ["Instagram"], style: "karimu", language: "en-US", link: "n/a — Link in bio",
      images: [], flagged: false, batch: "2026-12-14",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    // ================================================= Shorts & Reels
    post({
      id: "w261214-1", pillar: "Shorts & Reels", format: "Reel", kformat: "reel-cover", size: "story",
      title: "Reel: 14,129 Students, Soap in Every Classroom", funnelStage: "Attract", persona: "Global Citizen, Compassionate Contributor", program: "Water & sanitation — hygiene education",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🧼

In 2025, 14,129 students learned hygiene from their own trained teachers, with no Karimu involvement. Every classroom has a handwashing station with soap, and washing hands is part of the daily routine.

Handwashing with soap reduces diarrheal disease by 30% (WHO).`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#Handwashing", "#WASH", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 15–25s. Hook (0–2s): water running from a tap into a classroom handwashing sink. Cuts: students lining up, soap, the step-by-step drawings on the wall, a teacher leading the routine. Burned-in captions. End card: follow.",
      assets: "Cover: library photo of the handwashing station with step-by-step drawings at Tsaayo Primary School (Arri), Sep 2026. ASSET NEEDED: 3–4 clips (≤10 MB each) of students washing hands at a school handwashing station, led by their teacher, any ward, 2026 — to land in Karimu: Pictures. None found on the Drive this week (the Tsaayo Primary hygiene-training video of 13 Oct 2026 is 26 MB and shows a private setting, so it was not used).",
      altText: "A tiled handwashing station in a school courtyard at Tsaayo Primary, Tanzania, with a row of step-by-step handwashing drawings on the wall behind it.",
      notes: "Figures: 14,129 students received hygiene education from trained teachers, without Karimu involvement, 2025, all schools; handwashing stations with soap in all classrooms; handwashing is daily routine [AR25 p.14]. WHO context: handwashing with soap reduces diarrheal disease 30% [AR25 p.14]. Scope stated as '2025' (never the retired 4,500/163 line). The cover photo is from Tsaayo Primary (Arri) and the copy does not tie the 14,129 to that one school.",
      slides: [{ layout: "reel-cover", theme: "navy", title: "14,129 students. Soap in every classroom.", highlight: "Soap in every classroom.", subtitle: "Hygiene, taught by their own teachers. 2025.", photoFile: PH.tsaayoWash, photoPosition: "center 55%" }],
      pt: {
        title: "Reel: 14.129 alunos, sabão em toda sala de aula",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🧼

Em 2025, 14.129 alunos aprenderam higiene com os próprios professores, capacitados, sem nenhuma participação da Karimu. Toda sala de aula tem um ponto de lavagem de mãos com sabão, e lavar as mãos faz parte da rotina diária.

Lavar as mãos com sabão reduz as doenças diarreicas em 30% (OMS).`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#LavarAsMãos", "#Saneamento", "#ComunidadeLidera", "#Reels"],
        altText: "Um ponto de lavagem de mãos azulejado no pátio da escola Tsaayo Primary, na Tanzânia, com uma fileira de desenhos explicando passo a passo como lavar as mãos na parede ao fundo.",
        slides: [{ layout: "reel-cover", theme: "navy", title: "14.129 alunos. Sabão em toda sala de aula.", highlight: "Sabão em toda sala de aula.", subtitle: "Higiene, ensinada pelos próprios professores. 2025.", photoFile: PH.tsaayoWash, photoPosition: "center 55%" }],
      },
    }),

    // ================================================= Institutional & Special Dates
    post({
      id: "w261214-2", pillar: "Institutional & Special Dates", format: "Single Image", kformat: "single", size: "feed", flagged: true,
      title: "The Team That Runs Karimu in Tanzania", funnelStage: "Trust", persona: "Compassionate Contributor, Philanthropic Investor", program: "Institutional — our team / transparency",
      copy: `10 people. 6 tribes. One team. 🇹🇿

Karimu's Tanzania team has 10 employees from 6 tribes (Iraqw, Maasai, Makonde, Meru, Pare and Sambaa), with a 50/50 gender balance. They work alongside each community until it runs its programs on its own.

Outside Tanzania, no one receives a salary: everyone else is a volunteer.

As the year closes: asante sana to the team. Share this to say thank you.`,
      cta: "Share to say thank you",
      hashtags: ["#Karimu", "#Tanzania", "#CommunityLed", "#Team", "#NonProfit", "#Asante"],
      visual: "Single image 4:5, photo-headline: Shau (yellow shirt) pointing as he explains the new Dabil Secondary bathrooms to a district delegation at sunset; headline '10 people. 6 tribes. One team.'",
      assets: "New library photo: '2026-12-07 Dabil – Dabil secondary bathrooms – District commissioner and his team visited our projects – Shau explaining about the project (3)' (Drive > Karimu: Pictures, newest folder).",
      altText: "At sunset, a man in a yellow shirt points at a newly painted school building as he explains the project to a crowd of officials and community members in Dabil, Tanzania.",
      notes: "Figures: Tanzania team of 10 employees, 6 tribes (Iraqw, Maasai, Makonde, Meru, Pare, Sambaa), 50/50 gender balance [SC]; no one outside Tanzania receives a salary, volunteers only [SC]. ⚠ [SC] is published social copy, not a 2026 report: confirm the team is still 10 people before publishing. ⚠ The Drive file name says 'Shau explaining about the project'; the man in the yellow shirt is assumed to be Shau Erro Ae (Director, Karimu Foundation Tanzania, on the named-people list) — confirm, and confirm consent. He is not named on the slide. The visit (7 Dec 2026, district commissioner and team) comes from the Drive file name only; the copy does not mention it. Several people wear clothing with brand logos, off-centre.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Our team", badgeIcon: "people", eyebrow: "Karimu Tanzania", title: "10 people. 6 tribes. One team.", highlight: "One team.", subtitle: "50/50 gender balance. Outside Tanzania, everyone is a volunteer.", photoFile: PH.shau, photoPosition: "center 40%" }],
      pt: {
        title: "A equipe que faz a Karimu na Tanzânia",
        copy: `10 pessoas. 6 etnias. Uma equipe. 🇹🇿

A equipe da Karimu na Tanzânia tem 10 funcionários de 6 etnias (Iraqw, Maasai, Makonde, Meru, Pare e Sambaa), com equilíbrio de gênero 50/50. Eles trabalham ao lado de cada comunidade até ela tocar seus programas sozinha.

Fora da Tanzânia, ninguém recebe salário: todos os demais são voluntários.

No fim do ano: asante sana à equipe. Compartilhe para agradecer.`,
        cta: "Compartilhe para agradecer",
        hashtags: ["#Karimu", "#Tanzânia", "#ComunidadeLidera", "#Equipe", "#TerceiroSetor", "#Asante"],
        altText: "Ao pôr do sol, um homem de camiseta amarela aponta para um prédio escolar recém-pintado enquanto explica o projeto a um grupo de autoridades e moradores em Dabil, na Tanzânia.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Nossa equipe", badgeIcon: "people", eyebrow: "Karimu Tanzânia", title: "10 pessoas. 6 etnias. Uma equipe.", highlight: "Uma equipe.", subtitle: "Equilíbrio de gênero 50/50. Fora da Tanzânia, todos são voluntários.", photoFile: PH.shau, photoPosition: "center 40%" }],
      },
    }),

    // ================================================= Newsletter & Channel Push
    post({
      id: "w261214-3", pillar: "Newsletter & Channel Push", format: "Single Image", kformat: "square", size: "square",
      title: "Newsletter: The Field Report, in Your Inbox", funnelStage: "Act", persona: "Compassionate Contributor, Global Citizen", program: "Newsletter push",
      copy: `Want the full story behind the posts? 📬

Our newsletter is where Karimu's COO, Nelson Mattos, reports from the field: the classrooms going up in Arri and Dabil, the plan for Dabil's clean water, the health center that now delivers over 300 births a month.

Real numbers, straight from Tanzania. Subscribe through the link in bio.`,
      cta: "Subscribe to the newsletter (link in bio)",
      hashtags: ["#Karimu", "#Tanzania", "#Newsletter", "#CommunityLed", "#ImpactStories"],
      visual: "Square 1:1, photo-headline: builders laying blocks for the new Dabil Secondary classrooms; headline about the newsletter.",
      assets: "Library photo: block laying for the Dabil Secondary classrooms, 15 Oct 2026 (Drive > Karimu: Pictures). Make sure the bio link points to the newsletter sign-up page.",
      altText: "Builders in hard hats and high-visibility vests lay concrete blocks for new classrooms at Dabil Secondary School, Tanzania.",
      notes: "Topics are ones the COO newsletter already covers: secondary classrooms under construction at Dohom (Arri), Dabil and Maganjwa (Dabil) [NL Oct-26]; Dabil clean water, first phase $700,000, construction delayed to 2027 [NL Oct-26]; Dareda Kati maternity, over 300 births per month [NL Jul-26]. The post does not say how often the newsletter goes out (no approved figure). Publish 2–3 days before the next send; confirm the date and the sign-up link with Nelson Mattos.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Newsletter", badgeIcon: "book", eyebrow: "From the field", title: "The full story, in your inbox.", highlight: "in your inbox.", subtitle: "Classrooms, water and health, reported from Tanzania. Link in bio.", photoFile: PH.dabilBlocks, photoPosition: "center 40%" }],
      pt: {
        title: "Newsletter: o relatório do campo, no seu e-mail",
        copy: `Quer a história completa por trás dos posts? 📬

Na nossa newsletter, o COO da Karimu, Nelson Mattos, conta o que acontece no campo: as salas de aula subindo em Arri e Dabil, o plano para a água limpa de Dabil, o centro de saúde que hoje faz mais de 300 partos por mês.

Números reais, direto da Tanzânia. Assine pelo link na bio.`,
        cta: "Assine a newsletter (link na bio)",
        hashtags: ["#Karimu", "#Tanzânia", "#Newsletter", "#ComunidadeLidera", "#HistóriasDeImpacto"],
        altText: "Pedreiros de capacete e colete refletivo assentam blocos de concreto para novas salas de aula na Dabil Secondary School, na Tanzânia.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Newsletter", badgeIcon: "book", eyebrow: "Direto do campo", title: "A história completa, no seu e-mail.", highlight: "no seu e-mail.", subtitle: "Salas de aula, água e saúde, contadas da Tanzânia. Link na bio.", photoFile: PH.dabilBlocks, photoPosition: "center 40%" }],
      },
    }),

    // ================================================= Karimu Impact Stories
    post({
      id: "w261214-4", pillar: "Karimu Impact Stories", format: "Carousel", kformat: "carousel", size: "feed",
      title: "Dabil Secondary: The Bathrooms Came First", funnelStage: "Trust", persona: "Compassionate Contributor, Global Citizen", program: "Water & sanitation — Dabil Secondary bathrooms",
      copy: `In Dabil, the bathrooms came first. 🚻

Dabil Secondary School risked being closed by the government for lack of proper latrines. So after the door-to-door survey, the community and Karimu started there, ahead of the water system.

In August the walls were up. By December: new bathrooms for teachers, girls and boys, with handwashing sinks.

Preliminary survey findings show why it matters: ~20% of Dabil households have no latrine.

Follow along as Dabil's work continues.`,
      cta: "Follow along",
      hashtags: ["#Karimu", "#Tanzania", "#Sanitation", "#WASH", "#Dabil", "#CommunityLed", "#GirlsEducation", "#ImpactStories"],
      visual: "Carousel 4:5, 4 slides: cover (tiling the handwashing sink) → before/after (August roofing stage vs. December) → data card: where Dabil starts → follow/share CTA.",
      assets: "New library photos (Drive > Karimu: Pictures): girls' bathrooms at roofing stage, 28 Aug 2026; teachers', girls' and boys' bathrooms, 2 Dec 2026; tiling the handwashing sink, 27 Nov 2026.",
      altText: "A builder sets tiles on a new handwashing sink at Dabil Secondary School; the next slides show the bathroom block with bare walls in August and painted, roofed buildings with a water tank in December.",
      notes: "Dabil Secondary bathrooms: construction started after the door-to-door survey, prioritized ahead of water because the government was threatening to close the school for lack of proper latrines [NL Oct-26]. Dabil baseline survey, preliminary findings: ~20% of households with no latrine (open defecation), ~80% do not treat their drinking water, 11.5% suffered diarrhea in the previous 2 weeks; 3,673 households interviewed [NL Jul-26]. Dabil dropout 5.83%/yr [NL Jul-26]. Dabil water construction delayed to 2027 [NL Oct-26]. ⚠ The newsletter says 'construction started'; the 2 Dec 2026 photos show the buildings painted and roofed, so the post says 'new bathrooms' but never 'completed' or 'in use' — confirm status with the team before publishing. The August photo shows the girls' block only; the December photo shows all three blocks from another angle (labelled by month, not as an exact same-angle pair). No students in any photo.",
      slides: [
        { layout: "cover", badge: "Sanitation", eyebrow: "Dabil Secondary School", title: "In Dabil, the bathrooms came first.", highlight: "came first.", subtitle: "Why a school's bathrooms were built before the water system.", photoFile: PH.dabilSink, photoPosition: "center 45%" },
        { layout: "before-after", theme: "white", eyebrow: "2026", title: "August to December.", highlight: "December.", beforeLabel: "Aug 2026", afterLabel: "Dec 2026", beforePhotoFile: PH.dabilAug, afterPhotoFile: PH.dabilDec, calloutValue: "~20%", calloutText: "of Dabil households have no latrine (preliminary survey findings, 2026)." },
        { layout: "stats", theme: "blue", eyebrow: "Where Dabil starts", title: "Why the bathrooms came first.", highlight: "came first.", stats: [
          { value: "~20%", label: "of households with no latrine" },
          { value: "~80%", label: "do not treat their drinking water" },
          { value: "11.5%", label: "had diarrhea in the previous 2 weeks" },
          { value: "5.83%", label: "of students drop out each year" },
        ] },
        { layout: "cta", theme: "navy", eyebrow: "Next for Dabil", title: "Bathrooms now. Clean water next.", highlight: "Clean water next.", photoFile: PH.dabilDec, photoPosition: "center 55%", actions: [
          { icon: "heart", title: "Follow Karimu", text: "See Dabil's work continue." },
          { icon: "share", title: "Share", text: "Send this to someone who believes in clean, safe schools." },
        ] },
      ],
      pt: {
        title: "Dabil Secondary: os banheiros vieram primeiro",
        copy: `Em Dabil, os banheiros vieram primeiro. 🚻

A Dabil Secondary School corria o risco de ser fechada pelo governo por falta de latrinas adequadas. Então, depois da pesquisa porta a porta, a comunidade e a Karimu começaram por ali, antes do sistema de água.

Em agosto, as paredes estavam de pé. Em dezembro: banheiros novos para professores, meninas e meninos, com pias para lavar as mãos.

Os resultados preliminares da pesquisa mostram por que isso importa: ~20% das famílias de Dabil não têm latrina.

Acompanhe a continuação do trabalho em Dabil.`,
        cta: "Acompanhe",
        hashtags: ["#Karimu", "#Tanzânia", "#Saneamento", "#Dabil", "#ComunidadeLidera", "#EducaçãoDeMeninas", "#HistóriasDeImpacto"],
        altText: "Um pedreiro assenta azulejos numa pia nova para lavar as mãos na Dabil Secondary School; os próximos slides mostram o bloco de banheiros com paredes no osso em agosto e os prédios pintados e cobertos, com uma caixa d'água, em dezembro.",
        slides: [
          { layout: "cover", badge: "Saneamento", eyebrow: "Dabil Secondary School", title: "Em Dabil, os banheiros vieram primeiro.", highlight: "vieram primeiro.", subtitle: "Por que os banheiros de uma escola vieram antes do sistema de água.", photoFile: PH.dabilSink, photoPosition: "center 45%" },
          { layout: "before-after", theme: "white", eyebrow: "2026", title: "De agosto a dezembro.", highlight: "dezembro.", beforeLabel: "Ago 2026", afterLabel: "Dez 2026", beforePhotoFile: PH.dabilAug, afterPhotoFile: PH.dabilDec, calloutValue: "~20%", calloutText: "das famílias de Dabil não têm latrina (resultados preliminares da pesquisa, 2026)." },
          { layout: "stats", theme: "blue", eyebrow: "De onde Dabil parte", title: "Por que os banheiros vieram primeiro.", highlight: "vieram primeiro.", stats: [
            { value: "~20%", label: "das famílias sem latrina" },
            { value: "~80%", label: "não tratam a água que bebem" },
            { value: "11,5%", label: "tiveram diarreia nas 2 semanas anteriores" },
            { value: "5,83%", label: "dos alunos abandonam a escola por ano" },
          ] },
          { layout: "cta", theme: "navy", eyebrow: "O próximo passo em Dabil", title: "Banheiros agora. Água limpa depois.", highlight: "Água limpa depois.", photoFile: PH.dabilDec, photoPosition: "center 55%", actions: [
            { icon: "heart", title: "Siga a Karimu", text: "Acompanhe o trabalho em Dabil." },
            { icon: "share", title: "Compartilhe", text: "Mande para quem acredita em escolas limpas e seguras." },
          ] },
        ],
      },
    }),

    // ================================================= Karimu Talks
    post({
      id: "w261214-5", pillar: "Karimu Talks", format: "Story", kformat: "story", size: "story", flagged: true,
      title: "Karimu Talks Story: Tumaini Joseph and Savings Groups", funnelStage: "Trust", persona: "Global Citizen, Philanthropic Investor", program: "Financial services — savings groups",
      copy: `Story sequence (3 frames): who works on Financial Services → the question → the answer.

Tumaini Joseph is part of Karimu's Financial Services team in Tanzania. Since the program began, savings groups have received $99,759 and the federation $37,653 in financial assistance, with a 100% on-time repayment rate. Across Tanzania, 10% of savings-group loans go unrepaid.`,
      cta: "Tap the link / follow",
      hashtags: [],
      visual: "Story 9:16, 3 frames: intro (portrait) → poll sticker → answer (stat card). Add the poll sticker in Instagram (options: 50% / 75% / 100%).",
      assets: "Library photo: staff portrait of Tumaini Joseph, 27 Mar 2026 (Drive > Karimu: Pictures > Karimu staff; the file name ends in '_Altered', i.e. an edited version).",
      altText: "Story introducing Tumaini Joseph, from Karimu's Financial Services team, and the savings groups' 100% on-time repayment rate.",
      notes: "Financial assistance since the program began: $99,759 to individual savings groups and $37,653 to the federation, with a 100% on-time repayment rate [NL Jul-26] (never the retired $124,252). Context: across Tanzania, 10% of savings-group loans go unrepaid and a third of repayments are late [AR25 p.22]. Tumaini Joseph is on the named-people list (Financial Services). No words are attributed to Tumaini. ⚠ Confirm consent, current role and how Tumaini wants to be introduced. The portrait file is marked '_Altered' (edited background); confirm it is the approved version.",
      slides: [
        { layout: "photo-headline", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Financial Services", title: "Meet Tumaini Joseph.", highlight: "Tumaini Joseph.", subtitle: "Karimu's Financial Services team, working with savings groups in Tanzania.", photoFile: PH.tumaini, photoPosition: "center 20%" },
        { layout: "story-poll", theme: "navy", eyebrow: "Quick question", title: "How many savings-group loans were repaid on time?", highlight: "repaid on time?", subtitle: "Across Tanzania, 10% of savings-group loans go unrepaid." },
        { layout: "stat-card", theme: "blue", eyebrow: "The answer", value: "100%", label: "repaid on time.", note: "**$99,759** to savings groups and **$37,653** to the federation, since the program began.", source: "Karimu COO newsletter, July 2026" },
      ],
      pt: {
        title: "Story Karimu Talks: Tumaini Joseph e os grupos de poupança",
        copy: `Sequência de story (3 telas): quem trabalha nos Serviços Financeiros → a pergunta → a resposta.

Tumaini Joseph faz parte da equipe de Serviços Financeiros da Karimu na Tanzânia. Desde o início do programa, os grupos de poupança receberam US$ 99.759 e a federação US$ 37.653 em apoio financeiro, com 100% dos pagamentos em dia. Na Tanzânia como um todo, 10% dos empréstimos de grupos de poupança não são pagos.`,
        cta: "Toque no link / siga",
        hashtags: [],
        altText: "Story apresentando Tumaini Joseph, da equipe de Serviços Financeiros da Karimu, e a taxa de 100% de pagamentos em dia dos grupos de poupança.",
        slides: [
          { layout: "photo-headline", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Serviços Financeiros", title: "Conheça Tumaini Joseph.", highlight: "Tumaini Joseph.", subtitle: "Equipe de Serviços Financeiros da Karimu, junto aos grupos de poupança na Tanzânia.", photoFile: PH.tumaini, photoPosition: "center 20%" },
          { layout: "story-poll", theme: "navy", eyebrow: "Pergunta rápida", title: "Quantos empréstimos dos grupos foram pagos em dia?", highlight: "pagos em dia?", subtitle: "Na Tanzânia como um todo, 10% dos empréstimos de grupos de poupança não são pagos." },
          { layout: "stat-card", theme: "blue", eyebrow: "A resposta", value: "100%", label: "pagos em dia.", note: "**US$ 99.759** para os grupos de poupança e **US$ 37.653** para a federação, desde o início do programa.", source: "Newsletter do COO da Karimu, julho de 2026" },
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
    "w261214-1": {
      Facebook: { kformat: "reel-cover", size: "story", format: "Reel", link: SITE,
        title: "Reel: 14,129 Students, Soap in Every Classroom",
        copy: `Soap in every classroom. 🧼

In 2025, 14,129 students learned hygiene from their own trained teachers, with no Karimu involvement. Every classroom has a handwashing station with soap, and washing hands is part of the school day.

It matters: handwashing with soap reduces diarrheal disease by 30% and acute respiratory infections by 17% (WHO).

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#Handwashing", "#Tanzania"],
        altText: "A tiled handwashing station at Tsaayo Primary, Tanzania, with step-by-step handwashing drawings on the wall.",
        versions: { "pt-BR": {
          title: "Reel: 14.129 alunos, sabão em toda sala de aula",
          copy: `Sabão em toda sala de aula. 🧼

Em 2025, 14.129 alunos aprenderam higiene com os próprios professores, capacitados, sem nenhuma participação da Karimu. Toda sala de aula tem um ponto de lavagem de mãos com sabão, e lavar as mãos faz parte do dia na escola.

Isso importa: lavar as mãos com sabão reduz as doenças diarreicas em 30% e as infecções respiratórias agudas em 17% (OMS).

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#LavarAsMãos", "#Tanzânia"],
          altText: "Um ponto de lavagem de mãos azulejado na escola Tsaayo Primary, na Tanzânia, com desenhos de passo a passo na parede.",
        } } },
      LinkedIn: { kformat: "reel-cover", size: "story", format: "Native video", link: SITE,
        title: "14,129 Students, Soap in Every Classroom",
        copy: `14,129 students learned hygiene in 2025, taught by their own teachers, with no Karimu involvement.

That last part is the point. Karimu trained teachers; now the schools run the program themselves. Every classroom has a handwashing station with soap, and handwashing is a daily routine. The WHO links handwashing with soap to 30% less diarrheal disease.

What does a program need before it can run without the organization that started it?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#WASH", "#Sustainability", "#InternationalDevelopment", "#Tanzania", "#SocialImpact"],
        altText: "A school handwashing station in Tanzania with step-by-step handwashing drawings on the wall.",
        versions: { "pt-BR": {
          title: "14.129 alunos, sabão em toda sala de aula",
          copy: `14.129 alunos aprenderam higiene em 2025, com os próprios professores, sem nenhuma participação da Karimu.

Essa última parte é o ponto. A Karimu capacitou os professores; agora as escolas tocam o programa sozinhas. Toda sala de aula tem um ponto de lavagem de mãos com sabão, e lavar as mãos é rotina diária. A OMS associa lavar as mãos com sabão a 30% menos doenças diarreicas.

Do que um programa precisa antes de funcionar sem a organização que o começou?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#Saneamento", "#Sustentabilidade", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial"],
          altText: "Um ponto de lavagem de mãos numa escola da Tanzânia, com desenhos de passo a passo na parede.",
        } } },
      YouTube: { kformat: "reel-cover", size: "story", format: "Short", link: SITE,
        title: "14,129 students, soap in every classroom #Shorts",
        copy: `In 2025, 14,129 students learned hygiene from their own trained teachers, and every classroom has a handwashing station with soap.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"],
        altText: "A school handwashing station in Tanzania with step-by-step drawings on the wall.",
        versions: { "pt-BR": {
          title: "14.129 alunos, sabão em toda sala #Shorts",
          copy: `Em 2025, 14.129 alunos aprenderam higiene com os próprios professores, capacitados, e toda sala de aula tem um ponto de lavagem de mãos com sabão.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"],
          altText: "Um ponto de lavagem de mãos numa escola da Tanzânia, com desenhos de passo a passo na parede.",
        } } },
    },

    "w261214-2": {
      Facebook: { kformat: "single", size: "feed", format: "Single image", link: SITE,
        title: "The Team That Runs Karimu in Tanzania",
        copy: `As 2026 comes to a close, a thank-you to the people who do this work every day. 🇹🇿

Karimu's Tanzania team has 10 employees, from 6 tribes: Iraqw, Maasai, Makonde, Meru, Pare and Sambaa. Half are women, half are men. They work alongside each community until it runs its programs on its own.

Outside Tanzania, no one at Karimu receives a salary. Everyone else is a volunteer.

Asante sana, team. Share this to say thank you, and meet the team at ${SITE}`,
        cta: "Share to say thank you", hashtags: ["#Karimu", "#Tanzania", "#Asante"],
        altText: "At sunset, a man in a yellow shirt points at a newly painted school building as he explains the project to officials and community members in Dabil, Tanzania.",
        versions: { "pt-BR": {
          title: "A equipe que faz a Karimu na Tanzânia",
          copy: `Com 2026 chegando ao fim, um obrigado a quem faz este trabalho todos os dias. 🇹🇿

A equipe da Karimu na Tanzânia tem 10 funcionários, de 6 etnias: Iraqw, Maasai, Makonde, Meru, Pare e Sambaa. Metade mulheres, metade homens. Eles trabalham ao lado de cada comunidade até ela tocar seus programas sozinha.

Fora da Tanzânia, ninguém na Karimu recebe salário. Todos os demais são voluntários.

Asante sana, equipe. Compartilhe para agradecer e conheça a equipe em ${SITE}`,
          cta: "Compartilhe para agradecer", hashtags: ["#Karimu", "#Tanzânia", "#Asante"],
          altText: "Ao pôr do sol, um homem de camiseta amarela aponta para um prédio escolar recém-pintado enquanto explica o projeto a autoridades e moradores em Dabil, na Tanzânia.",
        } } },
      LinkedIn: Object.assign({}, LI_IMG, {
        title: "The Team That Runs Karimu in Tanzania",
        copy: `Outside Tanzania, no one at Karimu receives a salary.

The paid team is in Tanzania: 10 employees from 6 tribes (Iraqw, Maasai, Makonde, Meru, Pare, Sambaa), with a 50/50 gender balance. Everyone else is a volunteer. Local staff, who share the language and the context, work alongside each community until it runs its programs on its own.

As the year closes, a thank-you to them.

How does your organization decide where its salaries go?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#NonProfit", "#LocalLeadership", "#Philanthropy", "#Tanzania", "#SocialImpact"],
        altText: "A Karimu team member points at a newly painted school building as he explains the project to a delegation in Dabil, with the headline '10 people. 6 tribes. One team.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Our team", badgeIcon: "people", eyebrow: "Karimu Tanzania", title: "10 people. 6 tribes. One team.", highlight: "One team.", subtitle: "50/50 gender balance. Outside Tanzania, everyone is a volunteer.", photoFile: PH.shau, photoPosition: "center 42%" }],
        versions: { "pt-BR": {
          title: "A equipe que faz a Karimu na Tanzânia",
          copy: `Fora da Tanzânia, ninguém na Karimu recebe salário.

A equipe remunerada está na Tanzânia: 10 funcionários de 6 etnias (Iraqw, Maasai, Makonde, Meru, Pare, Sambaa), com equilíbrio de gênero 50/50. Todos os demais são voluntários. A equipe local, que fala a língua e conhece o contexto, trabalha ao lado de cada comunidade até ela tocar seus programas sozinha.

No fim do ano, um obrigado a eles.

Como a sua organização decide para onde vão os salários?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#TerceiroSetor", "#LiderançaLocal", "#Filantropia", "#Tanzânia", "#ImpactoSocial"],
          altText: "Um membro da equipe da Karimu aponta para um prédio escolar recém-pintado enquanto explica o projeto a uma comitiva em Dabil, com o título '10 pessoas. 6 etnias. Uma equipe.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Nossa equipe", badgeIcon: "people", eyebrow: "Karimu Tanzânia", title: "10 pessoas. 6 etnias. Uma equipe.", highlight: "Uma equipe.", subtitle: "Equilíbrio de gênero 50/50. Fora da Tanzânia, todos são voluntários.", photoFile: PH.shau, photoPosition: "center 42%" }],
        } },
      }),
      YouTube: Object.assign({}, YT_IMG, {
        title: "The Team That Runs Karimu in Tanzania",
        copy: `Meet the team behind every video on this channel: 10 people from 6 tribes in Tanzania, with a 50/50 gender balance. Outside Tanzania, everyone at Karimu is a volunteer. Asante sana, team! Subscribe to see their work in 2027.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania"],
        altText: "A Karimu team member explains a new school building to a delegation in Dabil, with the headline '10 people. 6 tribes. One team.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Our team", badgeIcon: "people", eyebrow: "Karimu Tanzania", title: "10 people. 6 tribes. One team.", highlight: "One team.", subtitle: "Outside Tanzania, everyone is a volunteer.", photoFile: PH.shau, photoPosition: "center 40%" }],
        versions: { "pt-BR": {
          title: "A equipe que faz a Karimu na Tanzânia",
          copy: `Conheça a equipe por trás de cada vídeo deste canal: 10 pessoas de 6 etnias na Tanzânia, com equilíbrio de gênero 50/50. Fora da Tanzânia, todos na Karimu são voluntários. Asante sana, equipe! Inscreva-se para ver o trabalho deles em 2027.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia"],
          altText: "Um membro da equipe da Karimu explica um prédio escolar novo a uma comitiva em Dabil, com o título '10 pessoas. 6 etnias. Uma equipe.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Nossa equipe", badgeIcon: "people", eyebrow: "Karimu Tanzânia", title: "10 pessoas. 6 etnias. Uma equipe.", highlight: "Uma equipe.", subtitle: "Fora da Tanzânia, todos são voluntários.", photoFile: PH.shau, photoPosition: "center 40%" }],
        } },
      }),
    },

    "w261214-3": {
      Facebook: { kformat: "square", size: "square", format: "Single image", link: SITE,
        title: "Newsletter: The Field Report, in Your Inbox",
        copy: `Want the full story behind our posts? 📬

In Karimu's newsletter, our COO, Nelson Mattos, reports from the field: the new secondary classrooms going up in Arri and Dabil, the plan for clean water in Dabil, and the Dareda Kati Health Center, where the maternity ward now delivers over 300 births a month.

Real numbers, straight from Tanzania, including what is behind schedule and why.

Subscribe at ${SITE}`,
        cta: "Subscribe to the newsletter", hashtags: ["#Karimu", "#Tanzania", "#Newsletter"],
        altText: "Builders in hard hats and high-visibility vests lay concrete blocks for new classrooms at Dabil Secondary School, Tanzania.",
        versions: { "pt-BR": {
          title: "Newsletter: o relatório do campo, no seu e-mail",
          copy: `Quer a história completa por trás dos nossos posts? 📬

Na newsletter da Karimu, nosso COO, Nelson Mattos, conta o que acontece no campo: as novas salas do ensino secundário subindo em Arri e Dabil, o plano para a água limpa de Dabil e o Centro de Saúde de Dareda Kati, onde a maternidade hoje faz mais de 300 partos por mês.

Números reais, direto da Tanzânia, incluindo o que está atrasado e por quê.

Assine em ${SITE}`,
          cta: "Assine a newsletter", hashtags: ["#Karimu", "#Tanzânia", "#Newsletter"],
          altText: "Pedreiros de capacete e colete refletivo assentam blocos de concreto para novas salas de aula na Dabil Secondary School, na Tanzânia.",
        } } },
      LinkedIn: Object.assign({}, LI_IMG, {
        title: "Newsletter: The Field Report, in Your Inbox",
        copy: `Most nonprofit updates share the wins. Ours also share the delays.

In Karimu's newsletter, COO Nelson Mattos reports from rural Tanzania with the numbers: new secondary classrooms under construction in Arri and Dabil, a $700,000 first phase for Dabil's clean water, now planned for 2027 for lack of funds, and a maternity ward built for 50–60 births a month that now delivers over 300.

What do you want to see in a nonprofit's field report?

Subscribe: ${SITE}`,
        cta: "Subscribe", hashtags: ["#Transparency", "#NonProfit", "#InternationalDevelopment", "#Tanzania", "#Philanthropy"],
        altText: "Builders lay concrete blocks for new classrooms at Dabil Secondary School, with the headline 'The full story, in your inbox.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Newsletter", badgeIcon: "book", eyebrow: "From the field", title: "The full story, in your inbox.", highlight: "in your inbox.", subtitle: "Classrooms, water and health, reported from Tanzania.", photoFile: PH.dabilBlocks, photoPosition: "center 45%" }],
        versions: { "pt-BR": {
          title: "Newsletter: o relatório do campo, no seu e-mail",
          copy: `A maioria das atualizações de ONGs mostra as vitórias. As nossas também mostram os atrasos.

Na newsletter da Karimu, o COO Nelson Mattos conta, com números, o que acontece na Tanzânia rural: novas salas do ensino secundário em construção em Arri e Dabil, uma primeira fase de US$ 700.000 para a água limpa de Dabil, agora prevista para 2027 por falta de recursos, e uma maternidade feita para 50–60 partos por mês que hoje faz mais de 300.

O que você quer ver no relatório de campo de uma ONG?

Assine: ${SITE}`,
          cta: "Assine", hashtags: ["#Transparência", "#TerceiroSetor", "#DesenvolvimentoInternacional", "#Tanzânia", "#Filantropia"],
          altText: "Pedreiros assentam blocos de concreto para novas salas de aula na Dabil Secondary School, com o título 'A história completa, no seu e-mail.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Newsletter", badgeIcon: "book", eyebrow: "Direto do campo", title: "A história completa, no seu e-mail.", highlight: "no seu e-mail.", subtitle: "Salas de aula, água e saúde, contadas da Tanzânia.", photoFile: PH.dabilBlocks, photoPosition: "center 45%" }],
        } },
      }),
      YouTube: Object.assign({}, YT_IMG, {
        title: "Newsletter: The Field Report, in Your Inbox",
        copy: `Like these updates? Our newsletter has the full story from the field: new classrooms in Arri and Dabil, Dabil's clean-water plan, and a maternity ward now delivering over 300 births a month. Sign up at ${SITE}, and subscribe here for the videos.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania"],
        altText: "Builders lay concrete blocks for new classrooms at Dabil Secondary School, with the headline 'The full story, in your inbox.'",
        versions: { "pt-BR": {
          title: "Newsletter: o relatório do campo, no seu e-mail",
          copy: `Gosta destas novidades? Nossa newsletter traz a história completa do campo: salas de aula novas em Arri e Dabil, o plano de água limpa de Dabil e uma maternidade que hoje faz mais de 300 partos por mês. Assine em ${SITE} e inscreva-se aqui para ver os vídeos.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia"],
          altText: "Pedreiros assentam blocos de concreto para novas salas de aula na Dabil Secondary School, com o título 'A história completa, no seu e-mail.'",
        } },
      }),
    },

    "w261214-4": {
      Facebook: { kformat: "carousel", size: "feed", format: "Carousel (multi-image post)", link: SITE,
        title: "Dabil Secondary: The Bathrooms Came First",
        copy: `In Dabil, the bathrooms came first. 🚻

Dabil Secondary School risked being closed by the government for lack of proper latrines. After the door-to-door survey of 3,673 households, the community and Karimu started there, even before the water system.

In August the walls were going up. By December: new bathrooms for teachers, girls and boys, with handwashing sinks.

The survey's preliminary findings show where Dabil starts: ~20% of households have no latrine, ~80% do not treat their drinking water, and 11.5% had diarrhea in the previous two weeks.

Clean water is next, planned for 2027. Follow the page to see it happen, and read more at ${SITE}`,
        cta: "Follow the page", hashtags: ["#Karimu", "#Sanitation", "#Tanzania"],
        altText: "Carousel: a builder tiles a new handwashing sink at Dabil Secondary; the bathroom block in August and in December; Dabil's survey figures; follow and share.",
        versions: { "pt-BR": {
          title: "Dabil Secondary: os banheiros vieram primeiro",
          copy: `Em Dabil, os banheiros vieram primeiro. 🚻

A Dabil Secondary School corria o risco de ser fechada pelo governo por falta de latrinas adequadas. Depois da pesquisa porta a porta com 3.673 famílias, a comunidade e a Karimu começaram por ali, antes mesmo do sistema de água.

Em agosto, as paredes estavam subindo. Em dezembro: banheiros novos para professores, meninas e meninos, com pias para lavar as mãos.

Os resultados preliminares da pesquisa mostram de onde Dabil parte: ~20% das famílias não têm latrina, ~80% não tratam a água que bebem e 11,5% tiveram diarreia nas duas semanas anteriores.

A água limpa vem depois, prevista para 2027. Siga a página para acompanhar e saiba mais em ${SITE}`,
          cta: "Siga a página", hashtags: ["#Karimu", "#Saneamento", "#Tanzânia"],
          altText: "Carrossel: um pedreiro azuleja uma pia nova na Dabil Secondary; o bloco de banheiros em agosto e em dezembro; os números da pesquisa de Dabil; siga e compartilhe.",
        } } },
      LinkedIn: { kformat: "carousel", size: "feed", format: "Document carousel (PDF of the slides)", link: SITE,
        title: "Dabil Secondary: The Bathrooms Came First",
        copy: `~20% of households in Dabil, Tanzania, have no latrine (preliminary findings of a 3,673-household survey).

So the first construction there was not the water system. It was bathrooms for Dabil Secondary School, which the government was threatening to close for lack of proper latrines. Walls in August; by December, new bathrooms for teachers, girls and boys, with handwashing sinks.

The baseline survey came first; the bathrooms went to the front of the line because the school's future depended on them. The $700,000 first phase of Dabil's water system follows, planned for 2027.

How do you decide what to build first when every need is urgent?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#WASH", "#Education", "#InternationalDevelopment", "#Tanzania", "#SocialImpact"],
        altText: "Document carousel: new bathrooms at Dabil Secondary, August vs. December 2026, and Dabil's preliminary survey figures (~20% no latrine, ~80% untreated water, 11.5% diarrhea, 5.83% dropout).",
        versions: { "pt-BR": {
          title: "Dabil Secondary: os banheiros vieram primeiro",
          copy: `~20% das famílias de Dabil, na Tanzânia, não têm latrina (resultados preliminares de uma pesquisa com 3.673 famílias).

Por isso, a primeira obra ali não foi o sistema de água. Foram os banheiros da Dabil Secondary School, que o governo ameaçava fechar por falta de latrinas adequadas. Paredes em agosto; em dezembro, banheiros novos para professores, meninas e meninos, com pias para lavar as mãos.

Primeiro veio a pesquisa de base; os banheiros passaram à frente porque o futuro da escola dependia deles. A primeira fase do sistema de água de Dabil, de US$ 700.000, vem em seguida, prevista para 2027.

Como decidir o que construir primeiro quando toda necessidade é urgente?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#Saneamento", "#Educação", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial"],
          altText: "Carrossel em documento: banheiros novos na Dabil Secondary, agosto vs. dezembro de 2026, e os números preliminares da pesquisa de Dabil (~20% sem latrina, ~80% sem tratar a água, 11,5% com diarreia, 5,83% de evasão).",
        } } },
      YouTube: Object.assign({}, YT_IMG, {
        title: "Dabil Secondary: The Bathrooms Came First",
        copy: `In Dabil, the bathrooms came first: Dabil Secondary School needed proper latrines to stay open. Walls in August, new bathrooms for teachers, girls and boys by December. ~20% of Dabil households have no latrine (preliminary survey). Subscribe to follow Dabil's next step: clean water.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Sanitation"],
        altText: "New painted bathroom blocks with a water tank at Dabil Secondary School, with the headline 'In Dabil, the bathrooms came first.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Sanitation", badgeIcon: "drop", eyebrow: "Dabil Secondary School", title: "In Dabil, the bathrooms came first.", highlight: "came first.", subtitle: "New bathrooms for teachers, girls and boys. December 2026.", photoFile: PH.dabilDec, photoPosition: "center 55%" }],
        versions: { "pt-BR": {
          title: "Dabil Secondary: os banheiros vieram primeiro",
          copy: `Em Dabil, os banheiros vieram primeiro: a Dabil Secondary School precisava de latrinas adequadas para continuar aberta. Paredes em agosto, banheiros novos para professores, meninas e meninos em dezembro. ~20% das famílias de Dabil não têm latrina (pesquisa preliminar). Inscreva-se para acompanhar o próximo passo: água limpa.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Saneamento"],
          altText: "Blocos de banheiros novos e pintados, com caixa d'água, na Dabil Secondary School, com o título 'Em Dabil, os banheiros vieram primeiro.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Saneamento", badgeIcon: "drop", eyebrow: "Dabil Secondary School", title: "Em Dabil, os banheiros vieram primeiro.", highlight: "vieram primeiro.", subtitle: "Banheiros novos para professores, meninas e meninos. Dezembro de 2026.", photoFile: PH.dabilDec, photoPosition: "center 55%" }],
        } },
      }),
    },

    "w261214-5": {
      Facebook: { kformat: "story", size: "story", format: "Story", link: SITE,
        title: "Karimu Talks Story: Tumaini Joseph and Savings Groups",
        copy: `Story sequence (3 frames), same as Instagram: Tumaini Joseph, from Karimu's Financial Services team → the poll → the answer: 100% of savings-group loans repaid on time ($99,759 to savings groups and $37,653 to the federation since the program began). Add the poll sticker and a link sticker to ${SITE}.`,
        cta: "Tap the link / follow", hashtags: [],
        altText: "Story introducing Tumaini Joseph, from Karimu's Financial Services team, and the savings groups' 100% on-time repayment rate.",
        versions: { "pt-BR": {
          title: "Story Karimu Talks: Tumaini Joseph e os grupos de poupança",
          copy: `Sequência de story (3 telas), igual ao Instagram: Tumaini Joseph, da equipe de Serviços Financeiros da Karimu → a enquete → a resposta: 100% dos empréstimos dos grupos de poupança pagos em dia (US$ 99.759 para os grupos e US$ 37.653 para a federação desde o início do programa). Adicione o sticker de enquete e um sticker de link para ${SITE}.`,
          cta: "Toque no link / siga", hashtags: [],
          altText: "Story apresentando Tumaini Joseph, da equipe de Serviços Financeiros da Karimu, e a taxa de 100% de pagamentos em dia dos grupos de poupança.",
        } } },
      LinkedIn: Object.assign({}, LI_IMG, {
        title: "Karimu Talks: Tumaini Joseph and Savings Groups",
        copy: `100% on-time repayment. Across Tanzania, 10% of savings-group loans go unrepaid.

Since Karimu's financial services program began, savings groups have received $99,759 and their federation $37,653 in financial assistance, and every repayment has come in on time.

Tumaini Joseph, from our Financial Services team in Tanzania, works with these groups. The training now focuses on transparency: members' knowledge of their group constitution and of group balances, meeting to meeting.

What makes a lending model trustworthy when there is no collateral?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#FinancialInclusion", "#Microfinance", "#InternationalDevelopment", "#Tanzania", "#SocialImpact"],
        altText: "Tumaini Joseph, from Karimu's Financial Services team, next to the figure '100% repaid on time'.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Financial Services · Tumaini Joseph", title: "100% repaid on time.", highlight: "on time.", subtitle: "$99,759 to savings groups and $37,653 to the federation, since the program began.", photoFile: PH.tumaini, photoPosition: "center 22%" }],
        versions: { "pt-BR": {
          title: "Karimu Talks: Tumaini Joseph e os grupos de poupança",
          copy: `100% dos pagamentos em dia. Na Tanzânia como um todo, 10% dos empréstimos de grupos de poupança não são pagos.

Desde o início do programa de serviços financeiros da Karimu, os grupos de poupança receberam US$ 99.759 e a federação deles US$ 37.653 em apoio financeiro, e todos os pagamentos chegaram em dia.

Tumaini Joseph, da nossa equipe de Serviços Financeiros na Tanzânia, trabalha com esses grupos. A capacitação agora foca em transparência: os membros conhecerem o estatuto do grupo e os saldos, reunião a reunião.

O que torna um modelo de crédito confiável quando não há garantia?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#InclusãoFinanceira", "#Microcrédito", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial"],
          altText: "Tumaini Joseph, da equipe de Serviços Financeiros da Karimu, ao lado do número '100% pagos em dia'.",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Serviços Financeiros · Tumaini Joseph", title: "100% pagos em dia.", highlight: "em dia.", subtitle: "US$ 99.759 para os grupos de poupança e US$ 37.653 para a federação, desde o início.", photoFile: PH.tumaini, photoPosition: "center 22%" }],
        } },
      }),
      YouTube: Object.assign({}, YT_IMG, {
        title: "Karimu Talks: Tumaini Joseph and Savings Groups",
        copy: `Quick quiz: what share of Karimu savings-group loans were repaid on time? The answer is 100%, across $99,759 to savings groups and $37,653 to the federation. Meet Tumaini Joseph, from our Financial Services team. Subscribe for more Karimu Talks.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#KarimuTalks"],
        altText: "Portrait of Tumaini Joseph, from Karimu's Financial Services team, with the headline '100% repaid on time.'",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Financial Services", title: "100% repaid on time.", highlight: "on time.", subtitle: "Meet Tumaini Joseph, from Karimu's savings-group team.", photoFile: PH.tumaini, photoPosition: "center 20%" }],
        versions: { "pt-BR": {
          title: "Karimu Talks: Tumaini Joseph e os grupos de poupança",
          copy: `Quiz rápido: quantos empréstimos dos grupos de poupança da Karimu foram pagos em dia? A resposta é 100%, de US$ 99.759 para os grupos e US$ 37.653 para a federação. Conheça Tumaini Joseph, da nossa equipe de Serviços Financeiros. Inscreva-se para ver mais Karimu Talks.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#KarimuTalks"],
          altText: "Retrato de Tumaini Joseph, da equipe de Serviços Financeiros da Karimu, com o título '100% pagos em dia.'",
          slides: [{ layout: "photo-headline", theme: "navy", badge: "Karimu Talks", badgeIcon: "people", eyebrow: "Serviços Financeiros", title: "100% pagos em dia.", highlight: "em dia.", subtitle: "Conheça Tumaini Joseph, da equipe dos grupos de poupança.", photoFile: PH.tumaini, photoPosition: "center 20%" }],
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
