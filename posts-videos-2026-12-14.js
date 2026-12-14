// posts-videos-2026-12-14.js — weekly Instagram Reel + YouTube Short built with
// tools/video/build-video.js, English (primary) + Portuguese.
//
// Each post carries `videos[lang]`: a small preview MP4 + cover committed in
// videos/previews/, the Drive id of the full 1080×1920 file in
// "Content Studio – Reels e Shorts"
// (https://drive.google.com/drive/folders/1_6Rea4pU_Gyg5fjER2BGe2flko6kMQNq)
// and `file`, the same MP4 in the `videos` branch (served at /videos/full/).
// Both: Arri residents cleaning the sedimentation tank of the water system
// (real footage, 8 Dec 2026), each with its own hook. Pending, like every draft.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const V = "videos/previews/";
  function vid(name, platform, driveId, duration) {
    return { platform, preview: V + name + "-preview.mp4", cover: V + name + "-cover.jpg", file: "videos/full/" + name + ".mp4", driveId, duration };
  }

  function post(o) {
    return Object.assign({
      style: "karimu", language: "en-US", pillar: "Shorts & Reels", link: "n/a — Link in bio",
      images: [], flagged: true, batch: "2026-12-14", funnelStage: "Attract",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const SOURCE = "Clips from the Drive (Karimu: Pictures, newest folder): four files named '2026-12-08-Arri ward-Expansion of Arri water project-Community (gather to) cleaning sedimentation tank to maintain water infrastructure' (ids 1syk2h7h…, 1VqB_CFG…, 19SyILxf…, 1IKCNzCt…, 1gf0Zhl3…; the second-to-last is low resolution, 360×640). Rejected: the end of clip 1IKCNzCt (camera pointed at someone's jeans), most of 19SyILxf (empty tanks only) and the 1.5 s flow-test clip of 16 Oct 2026 (too short).";

  const NEW = [
    post({
      id: "v261214-reel", channels: ["Instagram"], format: "Reel",
      persona: "Global Citizen, Compassionate Contributor", program: "Water — Arri system maintenance",
      title: "Reel: Who Keeps the Water Clean?",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 💧

Who keeps Arri's water clean? The community does. This month, residents got into the sedimentation tank of their water system and scrubbed it by hand.

A system lasts when the people who use it also look after it. Follow along for more from the field.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#CleanWater", "#Arri", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 23s. Hook (0–3.5s) 'Who keeps the water clean?' over residents gathering at the tanks; then residents scrubbing the sedimentation tank (3 clips); Karimu end card 'Kept by the community. Follow along.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: Arri residents gather beside the water tanks, then kneel inside a concrete sedimentation tank scrubbing it by hand; Karimu end card.",
      notes: SOURCE + " Facts: maintenance handover is working; Arri reached the under-30-day resolution goal in its Q2 2026 checks [NL Jul-26] [AR25]; communities find their own faults [NL Jul-26] — neither figure is used in the video. The date (8 Dec 2026) and place come from the file names. ⚠ Confirm consent for the residents on screen; some may be young people — check before publishing. No one is named.",
      videos: {
        "en-US": vid("reel-2026-12-14-en", "reel", "1W8bvgBTmxSfvZaufN3hnuMsCwzen9y28", 22.6),
        "pt-BR": vid("reel-2026-12-14-pt", "reel", "1TlbYtCzPtTcgvLO-qvyd3lmlDTH5FHnz", 22.6),
      },
      pt: {
        title: "Reel: quem mantém a água limpa?",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 💧

Quem mantém a água de Arri limpa? A própria comunidade. Este mês, os moradores entraram no tanque de sedimentação do sistema de água e o esfregaram à mão.

Um sistema dura quando quem o usa também cuida dele. Acompanhe para ver mais do campo.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#ÁguaLimpa", "#Arri", "#ComunidadeLidera", "#Reels"],
        altText: "Vídeo curto: moradores de Arri se reúnem ao lado dos tanques de água e depois se ajoelham dentro de um tanque de sedimentação de concreto, esfregando-o à mão; cartão final da Karimu.",
      },
    }),
    post({
      id: "v261214-short", channels: ["YouTube"], format: "Short",
      persona: "Global Citizen, Compassionate Contributor", program: "Water — Arri system maintenance",
      title: "Short: Cleaning Day at the Tank",
      copy: `Cleaning day at Arri's sedimentation tank. Residents scrub it by hand to keep their water system running, and almost fivefold more water now enters the system since the expansion.

Subscribe for more from Ayalagaya, Arri and Dabil.`,
      cta: "Subscribe",
      hashtags: ["#Karimu", "#Tanzania", "#CleanWater", "#Shorts"],
      visual: "YouTube Short 9:16, 20s. Hook (0–3.5s) 'Cleaning day at the tank.' over residents scrubbing; then a closer clip of the scrubbing; then residents gathered by the tanks; Karimu end card 'Water, kept by the community. Subscribe.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: Arri residents scrub a concrete sedimentation tank by hand, then gather beside the water tanks; Karimu end card.",
      notes: SOURCE + " Fact on screen: Arri expansion completed and in testing, almost fivefold increase in water entering the system [NL Oct-26]. Last week's Short covered building the expansion; this one is about the community maintaining it. ⚠ Confirm consent for the residents on screen. YouTube title suggestion: 'Cleaning day at Arri's water tank #Shorts'.",
      videos: {
        "en-US": vid("short-2026-12-14-en", "short", "10S29vpIDM8qxFPNCjPIyu7RQjwnDho09", 20),
        "pt-BR": vid("short-2026-12-14-pt", "short", "1tDsEC5_AsSVS_q-yRx21e7Z7TyEf7PbK", 20),
      },
      pt: {
        title: "Short: dia de limpeza no tanque",
        copy: `Dia de limpeza no tanque de sedimentação de Arri. Os moradores o esfregam à mão para manter o sistema de água funcionando, e desde a ampliação quase cinco vezes mais água entra no sistema.

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se",
        hashtags: ["#Karimu", "#Tanzânia", "#ÁguaLimpa", "#Shorts"],
        altText: "Vídeo curto: moradores de Arri esfregam à mão um tanque de sedimentação de concreto e depois se reúnem ao lado dos tanques de água; cartão final da Karimu.",
      },
    }),
  ];

  // ---- The same videos on the other platforms (same files, copy rewritten
  // per platform; knowledge/06-channel-playbooks.md → "Cross-platform set").
  const SITE = "https://karimufoundation.org";
  const PLATFORM_VERSIONS = {
    "v261214-reel": {
      Facebook: { format: "Reel", link: SITE,
        title: "Reel: Who Keeps the Water Clean?",
        copy: `Who keeps Arri's water clean? The community does. 💧

This month, Arri residents climbed into the sedimentation tank of their water system and scrubbed it by hand. The system was built with the community's own labor, and its upkeep is theirs too: in its 2026 checks, Arri reached Karimu's goal of resolving maintenance issues in under 30 days.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#CleanWater", "#Tanzania"],
        altText: "Short video: Arri residents gather by the water tanks, then scrub a concrete sedimentation tank by hand.",
        versions: { "pt-BR": {
          title: "Reel: quem mantém a água limpa?",
          copy: `Quem mantém a água de Arri limpa? A própria comunidade. 💧

Este mês, os moradores de Arri entraram no tanque de sedimentação do sistema de água e o esfregaram à mão. O sistema foi construído com o trabalho da comunidade, e a manutenção também é dela: nas verificações de 2026, Arri atingiu a meta da Karimu de resolver os problemas de manutenção em menos de 30 dias.

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#ÁguaLimpa", "#Tanzânia"],
          altText: "Vídeo curto: moradores de Arri se reúnem junto aos tanques de água e depois esfregam à mão um tanque de sedimentação de concreto.",
        } } },
      LinkedIn: { format: "Native video", link: SITE,
        title: "Who Keeps the Water Clean?",
        copy: `Under 30 days: Arri's water system now resolves maintenance issues within the goal Karimu sets for handover (Q2 2026 checks).

The video shows why. Residents clean the sedimentation tank themselves, by hand. Across Arri's villages, the community now identifies roughly 51% to 89% of system faults on its own.

Infrastructure is the easy part to fund. Who funds, and does, the maintenance in the projects you support?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#WaterSecurity", "#CommunityLed", "#Sustainability", "#Tanzania", "#SocialImpact"],
        altText: "Video: Arri residents scrub a concrete sedimentation tank of their water system by hand.",
        versions: { "pt-BR": {
          title: "Quem mantém a água limpa?",
          copy: `Menos de 30 dias: o sistema de água de Arri agora resolve os problemas de manutenção dentro da meta que a Karimu exige para a entrega (verificações do 2º trimestre de 2026).

O vídeo mostra por quê. Os próprios moradores limpam o tanque de sedimentação, à mão. Nas vilas de Arri, a comunidade já identifica sozinha de ~51% a 89% das falhas do sistema.

Infraestrutura é a parte fácil de financiar. Quem financia, e faz, a manutenção nos projetos que você apoia?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#SegurançaHídrica", "#ComunidadeLidera", "#Sustentabilidade", "#Tanzânia", "#ImpactoSocial"],
          altText: "Vídeo: moradores de Arri esfregam à mão o tanque de sedimentação de concreto do sistema de água.",
        } } },
      YouTube: { format: "Short", link: SITE,
        title: "Who keeps Arri's water clean? #Shorts",
        copy: `Arri residents clean the sedimentation tank of their water system by hand, December 2026.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"],
        visual: "Same file as the Reel. Its end card says 'Follow along.'; the separate Short (v261214-short) ends with 'Subscribe.'",
        altText: "Short video: Arri residents scrub a concrete sedimentation tank by hand; Karimu end card.",
        versions: { "pt-BR": {
          title: "Quem mantém a água de Arri limpa? #Shorts",
          copy: `Moradores de Arri limpam à mão o tanque de sedimentação do sistema de água, dezembro de 2026.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"],
          altText: "Vídeo curto: moradores de Arri esfregam à mão um tanque de sedimentação de concreto; cartão final da Karimu.",
        } } },
    },
    "v261214-short": {
      Instagram: { format: "Reel", link: "n/a — Link in bio",
        title: "Reel: Cleaning Day at the Tank",
        copy: `Cleaning day at the tank. 💧

Arri residents scrub the sedimentation tank of their water system by hand. Since the expansion, almost fivefold more water enters the system, and the community keeps it running.

Comment and share! We need your engagement to keep fighting extreme poverty.`,
        cta: "Comment and share", hashtags: ["#Karimu", "#Tanzania", "#CleanWater", "#Arri", "#CommunityLed", "#Reels"],
        visual: "Same file as the Short. Its end card says 'Subscribe.'; for Instagram, the Reel v261214-reel ends with 'Follow along.'",
        altText: "Short video: Arri residents scrub a concrete sedimentation tank by hand, then gather beside the water tanks; Karimu end card.",
        versions: { "pt-BR": {
          title: "Reel: dia de limpeza no tanque",
          copy: `Dia de limpeza no tanque. 💧

Moradores de Arri esfregam à mão o tanque de sedimentação do sistema de água. Desde a ampliação, quase cinco vezes mais água entra no sistema, e a comunidade o mantém funcionando.

Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema.`,
          cta: "Comente e compartilhe", hashtags: ["#Karimu", "#Tanzânia", "#ÁguaLimpa", "#Arri", "#ComunidadeLidera", "#Reels"],
          altText: "Vídeo curto: moradores de Arri esfregam à mão um tanque de sedimentação de concreto e depois se reúnem junto aos tanques; cartão final da Karimu.",
        } } },
      Facebook: { format: "Reel", link: SITE,
        title: "Reel: Cleaning Day at the Tank",
        copy: `Cleaning day at Arri's water tank. 💧

Residents scrubbed the sedimentation tank by hand to keep their water system running. After the expansion, almost fivefold more water now enters the system, and the community looks after every part of it.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#CleanWater", "#Tanzania"],
        altText: "Short video: Arri residents scrub a concrete sedimentation tank by hand, then gather beside the water tanks.",
        versions: { "pt-BR": {
          title: "Reel: dia de limpeza no tanque",
          copy: `Dia de limpeza no tanque de água de Arri. 💧

Os moradores esfregaram à mão o tanque de sedimentação para manter o sistema de água funcionando. Depois da ampliação, quase cinco vezes mais água entra no sistema, e a comunidade cuida de cada parte dele.

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#ÁguaLimpa", "#Tanzânia"],
          altText: "Vídeo curto: moradores de Arri esfregam à mão um tanque de sedimentação de concreto e depois se reúnem junto aos tanques.",
        } } },
      LinkedIn: { format: "Native video", link: SITE,
        title: "Cleaning Day at the Tank",
        copy: `Almost fivefold more water now enters Arri's water system after its expansion. Keeping it clean is the community's job.

In this video, residents scrub the sedimentation tank by hand. Arri's water committee maintains the system, and maintenance issues are now resolved in under 30 days, Karimu's goal for handover.

What is the best sign that a project no longer needs its funder?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#WaterSecurity", "#CommunityLed", "#InternationalDevelopment", "#Tanzania", "#SocialImpact"],
        altText: "Video: Arri residents scrub the sedimentation tank of their water system by hand.",
        versions: { "pt-BR": {
          title: "Dia de limpeza no tanque",
          copy: `Quase cinco vezes mais água entra agora no sistema de água de Arri depois da ampliação. Mantê-lo limpo é trabalho da comunidade.

Neste vídeo, moradores esfregam à mão o tanque de sedimentação. A comissão de água de Arri cuida do sistema, e os problemas de manutenção agora são resolvidos em menos de 30 dias, a meta da Karimu para a entrega.

Qual é o melhor sinal de que um projeto não precisa mais de quem o financiou?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#SegurançaHídrica", "#ComunidadeLidera", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial"],
          altText: "Vídeo: moradores de Arri esfregam à mão o tanque de sedimentação do sistema de água.",
        } } },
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
