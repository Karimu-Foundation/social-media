// posts-videos-2026-11-30.js — weekly Instagram Reel + YouTube Short built with
// tools/video/build-video.js, English (primary) + Portuguese.
//
// Each post carries `videos[lang]`: a small preview MP4 + cover committed in
// videos/previews/ and the Drive id of the full 1080×1920 file in
// "Content Studio – Reels e Shorts"
// (https://drive.google.com/drive/folders/1_6Rea4pU_Gyg5fjER2BGe2flko6kMQNq).
// They reinforce this week's volunteer post (w261130-4). Pending, like every draft.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const V = "videos/previews/";
  function vid(name, platform, driveId) {
    return { platform, preview: V + name + "-preview.mp4", cover: V + name + "-cover.jpg", driveId, duration: 19.8 };
  }

  const CLIPS_NOTE = "Clips: the Drive video '2026-09-23-Dabil Ward-Dental outreach-Mandi primary-18.mov' (3.3s, the only usable new clip ≤10 MB this week) plus three slow-zoom library photos of the dental outreach at Dareda Kati Primary, Ayalagaya, 28 Sep 2026 — partly a photo video. Figure used: oral hygiene lessons in all 18 primary schools [NL Oct-26]. ⚠ Confirm that the volunteers on screen agreed to be filmed and photographed; children are not named. One photo shows a dental-clinic logo on a volunteer's coat sleeve (not centred) — check it is acceptable.";

  function post(o) {
    return Object.assign({
      style: "karimu", language: "en-US", pillar: "Shorts & Reels", link: "n/a — Link in bio",
      images: [], flagged: true, batch: "2026-11-30",
      funnelStage: "Attract", persona: "Adventure Philanthropist, Global Citizen", program: "Volunteer trip — oral hygiene lessons, September 2026",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    post({
      id: "v261130-reel", channels: ["Instagram"], format: "Reel",
      title: "Reel: Brush Along with Us",
      copy: `Brush along with us! 🪥

In September, volunteers taught oral hygiene lessons in all 18 primary schools in Ayalagaya, Arri and Dabil, side by side with teachers and students.

Follow along for more from the field.`,
      cta: "Follow along",
      hashtags: ["#Karimu", "#Tanzania", "#Volunteering", "#OralHealth", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 20s. Hook (0–3.5s) 'Brush along with us.' over the Mandi Primary clip; caption per clip; Karimu end card 'Built with the community. Follow along.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: a volunteer hands out toothbrushes at Mandi Primary School in Dabil, then classrooms at Dareda Kati Primary School brush their teeth along with volunteers; Karimu end card.",
      notes: CLIPS_NOTE + " ⚠ 'in Ayalagaya, Arri and Dabil' assumes the 18 primary schools span the three wards — the newsletter says 'all 18 primary schools' without listing wards; confirm.",
      videos: {
        "en-US": vid("reel-2026-11-30-en", "reel", "1_hW3POxMc28VTCPlSDniSFwGA0i2rXAZ"),
        "pt-BR": vid("reel-2026-11-30-pt", "reel", "11K7puE2EC1w6aSbm1ybxM8SQZj7Z2EeB"),
      },
      pt: {
        title: "Reel: escove junto com a gente",
        copy: `Escove junto com a gente! 🪥

Em setembro, voluntários deram aulas de higiene bucal nas 18 escolas primárias de Ayalagaya, Arri e Dabil, lado a lado com professores e alunos.

Acompanhe para ver mais do campo.`,
        cta: "Acompanhe",
        hashtags: ["#Karimu", "#Tanzânia", "#Voluntariado", "#SaúdeBucal", "#ComunidadeLidera", "#Reels"],
        altText: "Vídeo curto: um voluntário entrega escovas de dente na Mandi Primary School, em Dabil; depois, turmas da Dareda Kati Primary School escovam os dentes junto com voluntários; cartão final da Karimu.",
      },
    }),
    post({
      id: "v261130-short", channels: ["YouTube"], format: "Short",
      title: "Short: One Lesson, 18 Schools",
      copy: `One lesson, 18 schools. In September, volunteers taught oral hygiene in all 18 primary schools where Karimu works in Tanzania, side by side with teachers and students.

Subscribe for more from Ayalagaya, Arri and Dabil.`,
      cta: "Subscribe",
      hashtags: ["#Karimu", "#Tanzania", "#Volunteering", "#Shorts"],
      visual: "YouTube Short 9:16, 20s. Hook 'One lesson. 18 schools.' over the Dareda Kati classroom; then the Mandi Primary clip; end card 'Built with the community. Subscribe.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: classrooms at Dareda Kati Primary School brush their teeth along with volunteers, and a volunteer hands out toothbrushes at Mandi Primary School; Karimu end card.",
      notes: CLIPS_NOTE + " YouTube title suggestion: 'One lesson, 18 schools #Shorts'.",
      videos: {
        "en-US": vid("short-2026-11-30-en", "short", "1YZs7bDjE73g1DtnQsBR_wWwXrkMoprMt"),
        "pt-BR": vid("short-2026-11-30-pt", "short", "1o_MWk9eBwW_6PyxUNR04cSHhoHYC5J0o"),
      },
      pt: {
        title: "Short: uma aula, 18 escolas",
        copy: `Uma aula, 18 escolas. Em setembro, voluntários deram aulas de higiene bucal nas 18 escolas primárias onde a Karimu atua na Tanzânia, lado a lado com professores e alunos.

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se",
        hashtags: ["#Karimu", "#Tanzânia", "#Voluntariado", "#Shorts"],
        altText: "Vídeo curto: turmas da Dareda Kati Primary School escovam os dentes junto com voluntários, e um voluntário entrega escovas de dente na Mandi Primary School; cartão final da Karimu.",
      },
    }),
  ];

  NEW.forEach((p) => {
    let at = -1;
    POSTS.forEach((x, i) => { if (x.pillar === p.pillar) at = i; });
    POSTS.splice(at + 1, 0, p);
  });
})();
