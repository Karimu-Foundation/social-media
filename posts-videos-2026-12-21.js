// posts-videos-2026-12-21.js — weekly Instagram Reel + YouTube Short built with
// tools/video/build-video.js, English (primary) + Portuguese.
//
// Each post carries `videos[lang]`: a small preview MP4 + cover committed in
// videos/previews/, the Drive id of the full 1080×1920 file in
// "Content Studio – Reels e Shorts"
// (https://drive.google.com/drive/folders/1_6Rea4pU_Gyg5fjER2BGe2flko6kMQNq)
// and `file`, the same MP4 in the `videos` branch (served at /videos/full/).
// Reel: the September 2026 dental outreach (2 real clips + 2 library photos);
// it is the video behind this week's Reel cover w261221-2. Short: the new
// Tsaayo Secondary hostels (photo video: the Drive videos of the hostels are
// 15–420 MB, too big for the connector); it reinforces w261221-4.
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
      images: [], flagged: true, batch: "2026-12-21", funnelStage: "Attract",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const REEL_SOURCE = "Clips (organized folder '_Edu Birthday Trip Sept 2026 – Organized'): '2026-09-23-Dabil Ward-Dental outreach-Mandi primary-18.mov' (1RurB9TI…, 3.3 s) and '2026-09-23-Dabil Ward-Volunteer work-Dabil Primary-52.mov' (1Zc_ATUk…, 5.8 s); photos from the library: toothbrushing lesson at Dareda Kati Primary (Ayalagaya, 28 Sep 2026) and students holding dental flyers at Dudiye Primary (Arri, 25 Sep 2026). Rejected: '2026-09-25-Ayalagaya Ward-Competition-12.mov' (volunteers walking across a field, no clear subject). Place and date come from the file names.";
  const SHORT_NOTE = "Photo video (slow zoom on 3 photos of 17 Dec 2026). The real footage of the hostels — '2026-12-07 Arri- Tsaayo boys and girls hostel-District commissioner and his team visited our projects (1)/(3)/(4).mp4' — is 15–420 MB, above the 10 MB connector limit; a smaller export would allow a real-footage version.";

  const NEW = [
    post({
      id: "v261221-reel", channels: ["Instagram"], format: "Reel",
      persona: "Global Citizen, Adventure Philanthropist", program: "Health — oral hygiene (volunteer trip)",
      title: "Reel: Brush. Rinse. Smile.",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🪥

In September, Karimu volunteers gave oral hygiene lessons in all 18 primary schools, and every third-grade student had a dental check.

Brush, rinse, smile, school by school. Follow along for more from the field.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#OralHealth", "#Volunteer", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 21s. Hook (0–3.5s) 'Brush. Rinse. Smile.' over a volunteer handing out dental kits at Mandi Primary (Dabil); a toothbrushing lesson ('Oral hygiene lessons in all 18 primary schools'); students holding dental flyers ('Dental checks for every third-grade student'); students at Dabil Primary; Karimu end card 'Healthy smiles, school by school. Follow along.' Cover: w261221-2.",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: a volunteer hands out dental kits to students at their desks, a volunteer dentist leads a toothbrushing lesson, students hold up dental flyers, and a crowd of students in blue uniforms gathers outside; Karimu end card.",
      notes: REEL_SOURCE + " Figures on screen: oral hygiene lessons in all 18 primary schools; dental checks for every third-grade student (Brazilian volunteer group, September 2026) [NL Oct-26]. ⚠ Children are recognizable in every clip and the volunteers are not named: confirm consent (schools) and that the volunteers agree to appear.",
      videos: {
        "en-US": vid("reel-2026-12-21-en", "reel", "1yGECq-4l_R1t15WAiFaGoUWtIWFJXMY_", 21),
        "pt-BR": vid("reel-2026-12-21-pt", "reel", "1T6bP2OFxoN-byRViRGV0kvXIb2ksdmos", 21),
      },
      pt: {
        title: "Reel: escove, enxágue, sorria",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🪥

Em setembro, voluntários da Karimu deram aulas de higiene bucal nas 18 escolas primárias, e todo aluno do 3º ano passou por um exame dental.

Escove, enxágue, sorria, escola por escola. Acompanhe para ver mais do campo.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#SaúdeBucal", "#Voluntariado", "#ComunidadeLidera", "#Reels"],
        altText: "Vídeo curto: um voluntário entrega kits dentais a alunos nas carteiras, uma dentista voluntária conduz uma aula de escovação, alunos mostram folhetos sobre saúde bucal e uma multidão de alunos de uniforme azul se reúne do lado de fora; cartão final da Karimu.",
      },
    }),
    post({
      id: "v261221-short", channels: ["YouTube"], format: "Short",
      persona: "Global Citizen, Compassionate Contributor", program: "Education — Tsaayo Secondary hostels",
      title: "Short: New Hostels at Tsaayo Secondary",
      copy: `New boys' and girls' hostels at Tsaayo Secondary School in Arri, photographed on December 17, 2026. Next for Tsaayo: new classrooms.

Subscribe for more from Ayalagaya, Arri and Dabil.`,
      cta: "Subscribe",
      hashtags: ["#Karimu", "#Tanzania", "#Education", "#Shorts"],
      visual: "YouTube Short 9:16, 17s, photo video. Hook (0–3.5s) 'New hostels at Tsaayo Secondary.' over both hostels; the girls' hostel; inside the boys' dormitory; Karimu end card 'Next for Tsaayo: new classrooms. Subscribe.'",
      assets: "Full video on the Drive (EN and PT). Preview here is reduced quality.",
      altText: "Short video: slow zoom over the new orange hostel buildings at Tsaayo Secondary School, the girls' hostel, and a dormitory with lockers and lights on; Karimu end card.",
      notes: SHORT_NOTE + " Facts: Tsaayo Secondary's new classrooms start once its student hostel is finished [NL Oct-26]. ⚠ Same status caveat as w261221-4: the video says 'new hostels', never 'completed' — confirm with the team. No people on screen. YouTube title suggestion: 'New hostels at a Tanzanian secondary school #Shorts'.",
      videos: {
        "en-US": vid("short-2026-12-21-en", "short", "1pvivDgEPxjfYJCdjdfUtKp8PA9Pycpea", 17, "Photo video"),
        "pt-BR": vid("short-2026-12-21-pt", "short", "1ARK0G5ev9ukgLyyuVMrbx0GoFw1epNEz", 17, "Vídeo de fotos"),
      },
      pt: {
        title: "Short: novos alojamentos na Tsaayo Secondary",
        copy: `Novos alojamentos masculino e feminino na Tsaayo Secondary School, em Arri, fotografados em 17 de dezembro de 2026. O próximo passo na Tsaayo: novas salas de aula.

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
        cta: "Inscreva-se",
        hashtags: ["#Karimu", "#Tanzânia", "#Educação", "#Shorts"],
        altText: "Vídeo curto: zoom lento sobre os novos prédios laranja dos alojamentos da Tsaayo Secondary School, o alojamento feminino e um dormitório com armários e luzes acesas; cartão final da Karimu.",
      },
    }),
  ];

  // ---- The same videos on the other platforms (same files, copy rewritten
  // per platform; knowledge/06-channel-playbooks.md → "Cross-platform set").
  const SITE = "https://karimufoundation.org";
  const PLATFORM_VERSIONS = {
    "v261221-reel": {
      Facebook: { format: "Reel", link: SITE,
        title: "Reel: Brush. Rinse. Smile.",
        copy: `Brush. Rinse. Smile. 🪥

In September 2026, Karimu volunteers gave oral hygiene lessons in all 18 primary schools across our wards, and every third-grade student had a dental check.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#OralHealth", "#Tanzania"],
        altText: "Short video: volunteers hand out dental kits and lead a toothbrushing lesson for students in Tanzania.",
        versions: { "pt-BR": {
          title: "Reel: escove, enxágue, sorria",
          copy: `Escove. Enxágue. Sorria. 🪥

Em setembro de 2026, voluntários da Karimu deram aulas de higiene bucal nas 18 escolas primárias dos nossos distritos, e todo aluno do 3º ano passou por um exame dental.

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#SaúdeBucal", "#Tanzânia"],
          altText: "Vídeo curto: voluntários entregam kits dentais e conduzem uma aula de escovação para alunos na Tanzânia.",
        } } },
      LinkedIn: { format: "Native video", link: SITE,
        title: "Brush. Rinse. Smile.",
        copy: `18 primary schools: oral hygiene lessons in every one, and a dental check for every third-grade student, using WHO metrics.

This is what a week of skilled volunteering looked like in rural Tanzania in September 2026. The checks leave a baseline the schools and health teams can track long after the volunteers leave.

What should a volunteer trip leave behind?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#SkilledVolunteering", "#GlobalHealth", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "Video: volunteers lead toothbrushing lessons in primary schools in Tanzania.",
        versions: { "pt-BR": {
          title: "Escove. Enxágue. Sorria.",
          copy: `18 escolas primárias: aulas de higiene bucal em todas e exame dental para todo aluno do 3º ano, com os indicadores da OMS.

Foi assim uma semana de voluntariado especializado na Tanzânia rural, em setembro de 2026. Os exames deixam uma linha de base que escolas e equipes de saúde podem acompanhar muito depois que os voluntários vão embora.

O que uma viagem de voluntários deve deixar?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#VoluntariadoEspecializado", "#SaúdeGlobal", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
          altText: "Vídeo: voluntários conduzem aulas de escovação em escolas primárias da Tanzânia.",
        } } },
      YouTube: { format: "Short", link: SITE,
        title: "Brush, rinse, smile: 18 schools in Tanzania #Shorts",
        copy: `Oral hygiene lessons in all 18 primary schools and a dental check for every third grader: Karimu's September 2026 volunteer trip.

${SITE}

Subscribe for more from Ayalagaya, Arri and Dabil.`,
        cta: "Subscribe", hashtags: ["#Karimu", "#Tanzania", "#Shorts"],
        altText: "Short video: volunteers lead a toothbrushing lesson in a Tanzanian school.",
        versions: { "pt-BR": {
          title: "Escove, enxágue, sorria: 18 escolas #Shorts",
          copy: `Aulas de higiene bucal nas 18 escolas primárias e exame dental para todo aluno do 3º ano: a viagem de voluntários da Karimu de setembro de 2026.

${SITE}

Inscreva-se para ver mais de Ayalagaya, Arri e Dabil.`,
          cta: "Inscreva-se", hashtags: ["#Karimu", "#Tanzânia", "#Shorts"],
          altText: "Vídeo curto: voluntários conduzem uma aula de escovação numa escola da Tanzânia.",
        } } },
    },

    "v261221-short": {
      Instagram: { format: "Reel", link: "n/a — Link in bio",
        title: "Reel: New Hostels at Tsaayo Secondary",
        copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🏫

New boys' and girls' hostels at Tsaayo Secondary School in Arri, photographed on December 17. Next for Tsaayo: new classrooms.

Follow along to see them go up.`,
        cta: "Comment and share", hashtags: ["#Karimu", "#Tanzania", "#Education", "#Arri", "#Reels"],
        altText: "Short video: the new hostel buildings at Tsaayo Secondary School and a dormitory with lockers.",
        versions: { "pt-BR": {
          title: "Reel: novos alojamentos na Tsaayo Secondary",
          copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🏫

Novos alojamentos masculino e feminino na Tsaayo Secondary School, em Arri, fotografados em 17 de dezembro. O próximo passo na Tsaayo: novas salas de aula.

Acompanhe para vê-las subir.`,
          cta: "Comente e compartilhe", hashtags: ["#Karimu", "#Tanzânia", "#Educação", "#Arri", "#Reels"],
          altText: "Vídeo curto: os novos prédios dos alojamentos da Tsaayo Secondary School e um dormitório com armários.",
        } } },
      Facebook: { format: "Reel", link: SITE,
        title: "Reel: New Hostels at Tsaayo Secondary",
        copy: `New hostels at Tsaayo Secondary School, Arri. 🏫

The boys' and girls' hostels, photographed on December 17. Karimu and the community are building secondary capacity first, because more students are expected to continue to secondary school after 2028. Next for Tsaayo: new classrooms.

Watch, share, and read more at ${SITE}`,
        cta: "Watch and share", hashtags: ["#Karimu", "#Education", "#Tanzania"],
        altText: "Short video: the new hostel buildings at Tsaayo Secondary School and a dormitory with lockers.",
        versions: { "pt-BR": {
          title: "Reel: novos alojamentos na Tsaayo Secondary",
          copy: `Novos alojamentos na Tsaayo Secondary School, em Arri. 🏫

Os alojamentos masculino e feminino, fotografados em 17 de dezembro. A Karimu e a comunidade estão ampliando primeiro o ensino secundário, porque mais alunos devem seguir para ele depois de 2028. O próximo passo na Tsaayo: novas salas de aula.

Assista, compartilhe e saiba mais em ${SITE}`,
          cta: "Assista e compartilhe", hashtags: ["#Karimu", "#Educação", "#Tanzânia"],
          altText: "Vídeo curto: os novos prédios dos alojamentos da Tsaayo Secondary School e um dormitório com armários.",
        } } },
      LinkedIn: { format: "Native video", link: SITE,
        title: "New Hostels at Tsaayo Secondary",
        copy: `Tanzania ends its end-of-primary national exam in 2028, and more students are expected to move on to secondary school.

At Tsaayo Secondary School in Arri, the new boys' and girls' hostels are up (December 17, 2026). Classrooms come next: the school is building ahead of the demand.

How far ahead does your organization plan for policy changes?

More: ${SITE}`,
        cta: "Read more", hashtags: ["#Education", "#InternationalDevelopment", "#Tanzania", "#SocialImpact", "#CommunityLed"],
        altText: "Video: the new hostel buildings at Tsaayo Secondary School in Arri, Tanzania.",
        versions: { "pt-BR": {
          title: "Novos alojamentos na Tsaayo Secondary",
          copy: `A Tanzânia acaba com o exame nacional do fim do primário em 2028, e mais alunos devem seguir para o ensino secundário.

Na Tsaayo Secondary School, em Arri, os novos alojamentos masculino e feminino estão de pé (17 de dezembro de 2026). As salas de aula vêm em seguida: a escola se prepara antes da demanda.

Com quanta antecedência a sua organização se prepara para mudanças de política?

Mais: ${SITE}`,
          cta: "Leia mais", hashtags: ["#Educação", "#DesenvolvimentoInternacional", "#Tanzânia", "#ImpactoSocial", "#ComunidadeLidera"],
          altText: "Vídeo: os novos prédios dos alojamentos da Tsaayo Secondary School, em Arri, Tanzânia.",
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
