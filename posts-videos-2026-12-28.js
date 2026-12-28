// posts-videos-2026-12-28.js — weekly Instagram Reel + YouTube Short built with
// tools/video/build-video.js, English (primary) + Portuguese.
//
// Each post carries `videos[lang]`: a small preview MP4 + cover committed in
// videos/previews/, the Drive id of the full 1080×1920 file in
// "Content Studio – Reels e Shorts"
// (https://drive.google.com/drive/folders/1_6Rea4pU_Gyg5fjER2BGe2flko6kMQNq)
// and `file`, the same MP4 in the `videos` branch (served at /videos/full/).
// Reel: a savings group meeting in Ayalagaya (1 real clip + 3 photos of the
// same meeting); it is the video behind this week's Reel cover w261228-3.
// Short: the Dareda Kati Primary playground (photo video: the Drive videos of
// it are 56 MB and 221 MB, too big for the connector); it reinforces w261228-5.
// Pending, like every draft.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const V = "videos/previews/";
  function vid(name, platform, driveId, duration, note) {
    const v = { platform, preview: V + name + "-preview.mp4", cover: V + name + "-cover.jpg", file: "videos/full/" + name + ".mp4", driveId, duration };
    if (note) v.note = note;
    return v;
  }

  function post(o) {
    return Object.assign({
      style: "karimu", language: "en-US", pillar: "Shorts & Reels", link: "n/a — Link in bio",
      images: [], flagged: true, batch: "2026-12-28", funnelStage: "Attract",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    post({
      id: "v261228-reel", channels: ["Instagram"], format: "Reel",
      persona: "Global Citizen, Compassionate Contributor", program: "Financial services — savings groups",
      title: "Reel: One Box. Everyone Watches.",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 💚

One green box, opened in front of the whole group: a savings group meeting in Ayalagaya, September 2026.

Karimu's loans to savings groups: $99,759 since the program began, 100% repaid on time. Follow along for more from the field.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#SavingsGroups", "#FinancialInclusion", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 21s. Hook (0–3.5s) 'One box. Everyone watches.' over real footage of two members at the box; the open box; a member with a notebook; the box and the group ('Karimu loans to savings groups: 100% repaid on time'); Karimu end card 'Savings, run by the community. Follow along.' Cover: w261228-3.",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: two savings group members open a green metal box in a classroom, a member follows a notebook, and the group sits around the room; Karimu end card.",
      notes: "Clip (organized folder '_Edu Birthday Trip Sept 2026 – Organized'): '2026-09-23-Ayalagaya Ward-Savings Group-09.mov' (1QCiVlqs…, 5.7 s, horizontal, on a blurred fill); photos: Savings Group-10, -02 and -08 of the same day. Rejected: '2026-09-25-Ayalagaya Ward-Competition-14.mov' (camera pointed at a table). Figures: $99,759 to individual savings groups since the program began, 100% on-time repayment [NL Jul-26]. ⚠ Members and visiting volunteers are recognizable: confirm consent. The group's name is not in the file name, so it is not given.",
      videos: {
        "en-US": vid("reel-2026-12-28-en", "reel", "1-znTXHvS6TKCN4xlGiwWMH125V4iF-np", 21),
        "pt-BR": vid("reel-2026-12-28-pt", "reel", "1NsfjTKbExq9-cHVZNfKKZ1VX-PYxejcx", 21),
      },
      pt: {
        title: "Reel: uma caixa, todos acompanham",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 💚

Uma caixa verde, aberta diante de todo o grupo: uma reunião de grupo de poupança em Ayalagaya, em setembro de 2026.

Empréstimos da Karimu aos grupos de poupança: US$ 99.759 desde o início do programa, 100% pagos em dia. Acompanhe para ver mais do campo.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#GruposDePoupança", "#InclusãoFinanceira", "#ComunidadeLidera", "#Reels"],
        altText: "Vídeo curto: dois integrantes de um grupo de poupança abrem uma caixa verde de metal numa sala de aula, uma integrante acompanha um caderno e o grupo está sentado em volta; cartão final da Karimu.",
      },
    }),
    post({
      id: "v261228-short", channels: ["YouTube"], format: "Short",
      persona: "Compassionate Contributor, Community Builder", program: "Education — inclusion, playground at Dareda Kati Primary",
      title: "Short: What Can Old Tires Become?",
      copy: `Old tires, pipes and pots became a playground designed for children with disabilities at Dareda Kati Primary School in Ayalagaya, Tanzania, completed in 2026.

Subscribe for more from Ayalagaya, Arri and Dabil.`,
      cta: "Subscribe",
      hashtags: ["#Karimu", "#Tanzania", "#InclusiveEducation", "#Shorts"],
      visual: "YouTube Short 9:16, 20s, photo video. Hook (0–3.5s) 'What can old tires become?' over the painted tires; the wall of pipes and funnels; the music wall; the whole playground; Karimu end card 'Play is for every child. Subscribe.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: slow zoom over painted tires in the sand, a play wall of pipes and funnels, a music wall of pots and cups, and the whole playground; Karimu end card.",
      notes: "Photo video (slow zoom on 4 photos of 8 Jun 2026). The real footage — '2026-05-26-Ayalagaya-Playground for the disabled kids (1).mp4' (56 MB) and '(6).mp4' (221 MB) — is above the 10 MB connector limit; a smaller export would allow a real-footage version. Facts: playground for children with disabilities at Dareda Kati Primary, completed and in use [NL Jul-26]. No people on screen. YouTube title suggestion: 'What can old tires become? #Shorts'.",
      videos: {
        "en-US": vid("short-2026-12-28-en", "short", "1aiBw77aTq--ODlZ-j5vOSjTuxhU0xOPn", 20, "Photo video"),
        "pt-BR": vid("short-2026-12-28-pt", "short", "1M1Bna0O3xr158mPTKofds0P7Rdhjp-6o", 20, "Vídeo de fotos"),
      },
      pt: {
        title: "Short: o que pneus velhos podem virar?",
        copy: `Pneus velhos, canos e panelas viraram um parquinho pensado para crianças com deficiência na Dareda Kati Primary School, em Ayalagaya, na Tanzânia, concluído em 2026.

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se",
        hashtags: ["#Karimu", "#Tanzânia", "#EducaçãoInclusiva", "#Shorts"],
        altText: "Vídeo curto: zoom lento sobre pneus pintados na areia, um painel de canos e funis, um painel musical de panelas e copos e o parquinho inteiro; cartão final da Karimu.",
      },
    }),
  ];

  // ---- The same videos on the other platforms (same files, copy rewritten
  // per platform; knowledge/06-channel-playbooks.md → "Cross-platform set").
  const SITE = "https://karimufoundation.org";
  const v = (format, link, en, pt) => Object.assign({ format, link }, en, { versions: { "pt-BR": pt } });
  const REEL_ALT = "Short video: savings group members open a green metal box in front of the group in Ayalagaya, Tanzania.";
  const REEL_ALT_PT = "Vídeo curto: integrantes de um grupo de poupança abrem uma caixa verde de metal diante do grupo em Ayalagaya, na Tanzânia.";
  const SHORT_ALT = "Short video: painted tires, play walls and the whole playground at Dareda Kati Primary School.";
  const SHORT_ALT_PT = "Vídeo curto: pneus pintados, painéis de brincar e o parquinho inteiro da Dareda Kati Primary School.";

  const PLATFORM_VERSIONS = {
    "v261228-reel": {
      Facebook: v("Reel", SITE, {
        title: "Reel: One Box. Everyone Watches.",
        copy: `What makes a savings group work? Start with a box that everyone can see. 💚

At this meeting in Ayalagaya, Tanzania, the group's box is opened with the whole room watching. Since the program began, Karimu has lent $99,759 to savings groups, and 100% was repaid on time.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#SavingsGroups", "#Tanzania", "#CommunityLed"], altText: REEL_ALT,
      }, {
        title: "Reel: uma caixa, todos acompanham",
        copy: `O que faz um grupo de poupança funcionar? Comece por uma caixa que todos podem ver. 💚

Nesta reunião em Ayalagaya, na Tanzânia, a caixa do grupo é aberta com a sala inteira acompanhando. Desde o início do programa, a Karimu emprestou US$ 99.759 a grupos de poupança, e 100% foi pago em dia.

Assista, compartilhe e saiba mais em ${SITE}`,
        cta: "Assista e compartilhe", hashtags: ["#GruposDePoupança", "#Tanzânia", "#ComunidadeLidera"], altText: REEL_ALT_PT,
      }),
      LinkedIn: v("Native video", SITE, {
        title: "One Box. Everyone Watches.",
        copy: `$99,759 lent to savings groups. 100% repaid on time.

The control system in this video costs very little: one box, opened in front of every member, at a meeting in Ayalagaya, Tanzania.

Peer visibility does work that paperwork cannot. Across Tanzania, 10% of savings-group loans go unrepaid.

What is the simplest accountability practice you have seen work?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#FinancialInclusion", "#Accountability", "#Tanzania", "#SocialImpact", "#CommunityLed"], altText: REEL_ALT,
      }, {
        title: "Uma caixa. Todos acompanham.",
        copy: `US$ 99.759 emprestados a grupos de poupança. 100% pagos em dia.

O sistema de controle deste vídeo custa muito pouco: uma caixa, aberta diante de cada integrante, numa reunião em Ayalagaya, na Tanzânia.

A visibilidade entre pares faz o que a papelada não consegue. Na Tanzânia, 10% dos empréstimos de grupos de poupança não são pagos.

Qual é a prática de prestação de contas mais simples que você já viu funcionar?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#InclusãoFinanceira", "#PrestaçãoDeContas", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"], altText: REEL_ALT_PT,
      }),
      YouTube: v("Short", SITE, {
        title: "One box, everyone watches: savings in Tanzania #Shorts",
        copy: `A savings group in Ayalagaya, Tanzania, opens its box in front of every member. Karimu's loans to savings groups: 100% repaid on time.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"], altText: REEL_ALT,
      }, {
        title: "Uma caixa, todos acompanham: poupança #Shorts",
        copy: `Um grupo de poupança em Ayalagaya, na Tanzânia, abre sua caixa diante de todos os integrantes. Empréstimos da Karimu aos grupos de poupança: 100% pagos em dia.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"], altText: REEL_ALT_PT,
      }),
    },

    "v261228-short": {
      Instagram: v("Reel", "n/a — Link in bio", {
        title: "Reel: What Can Old Tires Become?",
        copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🎨

What can old tires become? At Dareda Kati Primary School in Ayalagaya, a playground designed for children with disabilities, completed in 2026.

What was your favorite game as a child?`,
        cta: "Comment and share", hashtags: ["#Karimu", "#Tanzania", "#InclusiveEducation", "#Playground", "#Reels"], altText: SHORT_ALT,
      }, {
        title: "Reel: o que pneus velhos podem virar?",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🎨

O que pneus velhos podem virar? Na Dareda Kati Primary School, em Ayalagaya, um parquinho pensado para crianças com deficiência, concluído em 2026.

Qual era a sua brincadeira favorita na infância?`,
        cta: "Comente e compartilhe", hashtags: ["#Karimu", "#Tanzânia", "#EducaçãoInclusiva", "#Parquinho", "#Reels"], altText: SHORT_ALT_PT,
      }),
      Facebook: v("Reel", SITE, {
        title: "Reel: What Can Old Tires Become?",
        copy: `Tires to balance on. Pipes and funnels to pour and play. Pots and cups to make music. 🎨

This is the playground designed for children with disabilities at Dareda Kati Primary School in Ayalagaya, Tanzania, completed in 2026. While they play, the children build physical skills.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#InclusiveEducation", "#Playground", "#Tanzania"], altText: SHORT_ALT,
      }, {
        title: "Reel: o que pneus velhos podem virar?",
        copy: `Pneus para se equilibrar. Canos e funis para despejar e brincar. Panelas e copos para fazer música. 🎨

Este é o parquinho pensado para crianças com deficiência na Dareda Kati Primary School, em Ayalagaya, na Tanzânia, concluído em 2026. Enquanto brincam, as crianças desenvolvem habilidades físicas.

Assista, compartilhe e saiba mais em ${SITE}`,
        cta: "Assista e compartilhe", hashtags: ["#EducaçãoInclusiva", "#Parquinho", "#Tanzânia"], altText: SHORT_ALT_PT,
      }),
      LinkedIn: v("Native video", SITE, {
        title: "What Can Old Tires Become?",
        copy: `Tires, pipes, pots and paint: the materials list for an inclusive playground.

At Dareda Kati Primary School in Ayalagaya, Tanzania, a playground designed for children with disabilities was completed in 2026. Each element has a purpose: balance, coordination, sound.

Good inclusive design starts with who will use it, not with what the catalogue offers.

What is the most inventive low-cost design you have seen in a school?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#InclusiveDesign", "#DisabilityInclusion", "#Education", "#Tanzania", "#SocialImpact"], altText: SHORT_ALT,
      }, {
        title: "O que pneus velhos podem virar?",
        copy: `Pneus, canos, panelas e tinta: a lista de materiais de um parquinho inclusivo.

Na Dareda Kati Primary School, em Ayalagaya, na Tanzânia, um parquinho pensado para crianças com deficiência foi concluído em 2026. Cada elemento tem um propósito: equilíbrio, coordenação, som.

O bom design inclusivo começa por quem vai usar, não pelo que o catálogo oferece.

Qual foi o projeto de baixo custo mais criativo que você já viu numa escola?

Mais: ${SITE}`,
        cta: "Leia mais", hashtags: ["#DesignInclusivo", "#Inclusão", "#Educação", "#Tanzânia", "#ImpactoSocial"], altText: SHORT_ALT_PT,
      }),
    },
  };
  NEW.forEach((p) => {
    if (!PLATFORM_VERSIONS[p.id]) return;
    p.platforms = PLATFORM_VERSIONS[p.id];
    const base = p.channels[0];
    p.channels = [base].concat(["Instagram", "Facebook", "LinkedIn", "YouTube"].filter((c) => c !== base));
  });

  NEW.forEach((p) => {
    let at = -1;
    POSTS.forEach((x, i) => { if (x.pillar === p.pillar) at = i; });
    POSTS.splice(at + 1, 0, p);
  });
})();
