// posts-videos-2026-12-07.js — weekly Instagram Reel + YouTube Short built with
// tools/video/build-video.js, English (primary) + Portuguese.
//
// Each post carries `videos[lang]`: a small preview MP4 + cover committed in
// videos/previews/ and the Drive id of the full 1080×1920 file in
// "Content Studio – Reels e Shorts"
// (https://drive.google.com/drive/folders/1_6Rea4pU_Gyg5fjER2BGe2flko6kMQNq).
// Reel: girls' leadership training (Sept 2026 volunteer trip). Short: the Arri
// water expansion (photo video; reinforces w261207-2). Pending, like every draft.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const V = "videos/previews/";
  function vid(name, platform, driveId, duration) {
    return { platform, preview: V + name + "-preview.mp4", cover: V + name + "-cover.jpg", driveId, duration };
  }

  function post(o) {
    return Object.assign({
      style: "karimu", language: "en-US", pillar: "Shorts & Reels", link: "n/a — Link in bio",
      images: [], flagged: true, batch: "2026-12-07", funnelStage: "Attract",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    post({
      id: "v261207-reel", channels: ["Instagram"], format: "Reel",
      persona: "Adventure Philanthropist, Global Citizen", program: "Volunteer trip — girls' leadership training, September 2026",
      title: "Reel: Girls Who Will Lead",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 💪

In September, volunteers from Brazil led leadership training for girls from Tsaayo and Dohom Secondary Schools: games, teamwork, and a first look at careers, from mechanic to public health officer.

Follow along for more from the field.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#GirlsEducation", "#Leadership", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 22s. Hook (0–3.5s) 'Girls who will lead.' over the circle activity; clip 2 students and volunteers dancing; then two slow-zoom photos (handprints wall, career cards); Karimu end card 'The next leaders are here. Follow along.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: secondary-school girls in navy uniforms do a circle activity and dance with volunteers in a classroom, then a wall of painted handprints and career cards on a table; Karimu end card.",
      notes: "Clips from the Drive (organized Sept 2026 folder > Projects 2026 > Leadership Program 2026): '2026-09-26-Ayalagaya Ward-Leadership Program-108.mov' and '-056.mov', plus two photos from the same folder (-015 handprints, -097 career cards), now in the library. Fact: leadership training for female students from Tsaayo and Dohom Secondary Schools by the Brazilian volunteer group, September 2026 [NL Oct-26]. The careers named are the ones printed on the cards in the photo. No figures used. ⚠ Confirm consent from the school for the students on screen (minors) and from the volunteers; only first names are visible on the handprints, no full names. The folder says 'Ayalagaya Ward' (the venue); the captions do not name a place. Rejected this week: 'Leadership Program-041' (camera pointed at a wall) and 'Bacho Primary-01' (filmed through a bus windshield).",
      videos: {
        "en-US": vid("reel-2026-12-07-en", "reel", "1OyO8lBD5cYrm8jBHY2sD9QL-LrmcNiDB", 21.9),
        "pt-BR": vid("reel-2026-12-07-pt", "reel", "1CnGSldd1uMyzdn-60L8iu4H1V-hLSTwM", 21.9),
      },
      pt: {
        title: "Reel: meninas que vão liderar",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 💪

Em setembro, voluntários do Brasil conduziram uma formação de liderança para alunas das escolas secundárias de Tsaayo e Dohom: dinâmicas, trabalho em equipe e um primeiro contato com profissões, de mecânica a agente de saúde pública.

Acompanhe para ver mais do campo.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#EducaçãoDeMeninas", "#Liderança", "#ComunidadeLidera", "#Reels"],
        altText: "Vídeo curto: alunas do ensino secundário de uniforme azul-marinho fazem uma dinâmica em roda e dançam com voluntários numa sala de aula; depois, um mural de mãos pintadas e cartões de profissões sobre uma mesa; cartão final da Karimu.",
      },
    }),
    post({
      id: "v261207-short", channels: ["YouTube"], format: "Short",
      persona: "Global Citizen, Compassionate Contributor", program: "Water — Arri expansion",
      title: "Short: Almost Five Times More Water",
      copy: `Almost five times more water. In 2026 the Arri community carried the pipes up the mountains by hand and laid them in the trenches. Now the expansion is complete and in testing, with almost fivefold more water entering the system.

Subscribe for more from Ayalagaya, Arri and Dabil.`,
      cta: "Subscribe",
      hashtags: ["#Karimu", "#Tanzania", "#CleanWater", "#Shorts"],
      visual: "YouTube Short 9:16, 18s, photo video (slow zoom): pipes carried up the hillside (June) → community lowering the pipe into the trench (August) → flow-rate testing (October); Karimu end card 'Water, built by the community. Subscribe.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video of photos: Arri community members carry water pipes up a forested hillside, lower a pipe into a hand-dug trench, and water gushes from the new pipe into a tank during testing; Karimu end card.",
      notes: "PHOTO VIDEO: three library photos, no Drive footage — no usable video ≤10 MB of the Arri water expansion was found (the Drive has photos only for October's testing). Photos: carrying pipes, 29 Jun 2026; lowering the pipe into the trench, 6 Aug 2026; flow-rate testing, 22 Oct 2026 (new this week). Facts: community trenching and carrying pipes by hand [NL Jul-26]; expansion completed, in testing, almost fivefold increase in water entering the system [NL Oct-26]. ⚠ The people in the photos are not named; confirm consent. YouTube title suggestion: 'Almost five times more water for Arri #Shorts'.",
      videos: {
        "en-US": vid("short-2026-12-07-en", "short", "1QPTyErtwnGQbzRTDz5tOJ5bDmFc8_W1M", 18),
        "pt-BR": vid("short-2026-12-07-pt", "short", "1Q9VZXZqnQCkGGTByvb-2kU_H6RNpu6Rv", 18),
      },
      pt: {
        title: "Short: quase cinco vezes mais água",
        copy: `Quase cinco vezes mais água. Em 2026, a comunidade de Arri carregou os canos montanha acima à mão e os assentou nas valas. Agora a ampliação está pronta e em testes, com quase cinco vezes mais água entrando no sistema.

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se",
        hashtags: ["#Karimu", "#Tanzânia", "#ÁguaLimpa", "#Shorts"],
        altText: "Vídeo curto de fotos: moradores de Arri carregam canos de água por uma encosta de mata, baixam um cano numa vala cavada à mão, e a água jorra do novo cano num reservatório durante os testes; cartão final da Karimu.",
      },
    }),
  ];

  NEW.forEach((p) => {
    let at = -1;
    POSTS.forEach((x, i) => { if (x.pillar === p.pillar) at = i; });
    POSTS.splice(at + 1, 0, p);
  });
})();
