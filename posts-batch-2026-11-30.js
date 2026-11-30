// posts-batch-2026-11-30.js — weekly routine, Monday 30 Nov 2026.
// 5 Instagram drafts (rotation: Newsletter & Channel Push → replaced by
// Impact Stories because n11/n12 ran on 2026-11-20; Impact Stories, Karimu
// Talks, Transformed Volunteers, Shorts & Reels), English (primary) +
// Portuguese, in the Karimu templates.
//
// NEW DATA THIS WEEK: knowledge/07-impact-facts.md was updated from the
// October 2026 COO newsletter (Google Doc "2026-10-COO", tag [NL Oct-26]).
// Every figure below is from that file, with its source tag in `notes`.
// Photos: 8 added to the library this run from the organized Sept 2026 folder
// and Karimu: Pictures. All posts start as Pending and need human review.

(function () {
  "use strict";
  if (typeof POSTS === "undefined") return;

  const L = "images/library/";
  const PH = {
    maganjwa: L + "1YDT0_4vBH.jpg",   // Maganjwa Secondary classroom walls, Dabil, 9 Nov 2026
    dabilSec: L + "113CjzfuIX.jpg",   // Block laying, Dabil Secondary classrooms, 15 Oct 2026
    dohom: L + "1Y1AUIUZ9Y.jpg",      // Walls going up, Dohom Secondary, Arri, 27 Oct 2026
    brush1: L + "1BWDwcDm-z.jpg",     // Volunteer tooth-brushing lesson, Dareda Kati Primary, 28 Sep 2026
    brush3: L + "1ned0cGa1A.jpg",     // Classroom brushing along, Dareda Kati Primary, 28 Sep 2026
    biochar: L + "1-VOThRz5y.jpg",    // Farmers demonstrating a biochar pit, Ayalagaya, 23 Sep 2026
    chicks: L + "1RfrDFdyT0.jpg",     // Chicks in a brooder, family chicken farm, Ayalagaya, 27 Sep 2026
  };

  function post(o) {
    return Object.assign({
      channels: ["Instagram"], style: "karimu", language: "en-US", link: "n/a — Link in bio",
      images: [], flagged: false, batch: "2026-11-30",
    }, o, { versions: { "pt-BR": o.pt } });
  }

  const NEW = [
    // ================================================= Karimu Impact Stories (1)
    post({
      id: "w261130-1", pillar: "Karimu Impact Stories", format: "Carousel", kformat: "carousel", size: "feed",
      title: "Three Secondary Schools, Walls Going Up", funnelStage: "Trust", persona: "Compassionate Contributor, Global Citizen", program: "Education — secondary classrooms",
      copy: `New classrooms are going up at three secondary schools: Dohom Secondary in Arri, and Dabil Secondary and Maganjwa Secondary in Dabil. 🧱

Why secondary first? In 2028 the government ends the national exam at the end of primary school. More students will move on to secondary, and the classrooms need to be ready.

Next in line: Tsaayo Secondary, once its student hostel is finished, and Ayalagaya Secondary and High School, once its kitchen expansion is done.

Thank you to everyone who made this possible. Follow along as the walls go up.`,
      cta: "Follow along as the classrooms go up",
      hashtags: ["#Karimu", "#Tanzania", "#Education", "#SecondarySchool", "#CommunityLed", "#Manyara", "#ImpactStories"],
      visual: "Carousel 4:5, 4 slides: cover (Maganjwa walls) → the three schools + what's next → why secondary first (Dabil block laying) → thanks + follow CTA (Dohom).",
      assets: "Library photos: Maganjwa Secondary classroom walls (9 Nov 2026), Dabil Secondary block laying (15 Oct 2026), Dohom Secondary walls (27 Oct 2026). Drive > Karimu: Pictures.",
      altText: "New concrete-block classroom walls rising at Maganjwa Secondary School in Dabil, Tanzania; the slides list classroom construction at Dohom, Dabil and Maganjwa Secondary Schools.",
      notes: "Construction started at Dohom Secondary (Arri), Dabil Secondary and Maganjwa Secondary (Dabil); Tsaayo Secondary after its hostel; Ayalagaya Secondary and High School after the kitchen expansion [NL Oct-26]. 2028 end of the primary national exam → expected surge in secondary enrolment [NL Jul-26]. The $368K classrooms campaign reached its goal [NL Oct-26] — the copy thanks supporters without the figure and without an ask. ⚠ The Dohom photo is titled only 'Dohom secondary school' (27 Oct 2026): confirm it shows the new classrooms. The construction crews are not named or described as local; confirm before adding that.",
      slides: [
        { layout: "cover", badge: "Under construction", eyebrow: "Secondary classrooms", title: "Three schools. The walls are going up.", highlight: "The walls are going up.", subtitle: "Maganjwa Secondary School, Dabil, November 2026.", photoFile: PH.maganjwa, photoPosition: "center 40%" },
        { layout: "numbered", theme: "navy", eyebrow: "Where we're building", title: "Three schools now. Two next.", highlight: "Two next.", items: [
          { title: "Dohom Secondary · Arri", text: "New classrooms under construction." },
          { title: "Dabil Secondary · Dabil", text: "New classrooms under construction." },
          { title: "Maganjwa Secondary · Dabil", text: "New classrooms under construction." },
          { title: "Tsaayo Secondary · Arri", text: "Starts once the student hostel is finished." },
          { title: "Ayalagaya Secondary · Ayalagaya", text: "Starts once the kitchen expansion is done." },
        ] },
        { layout: "photo-text", theme: "white", eyebrow: "Why secondary first", title: "More students are coming. The rooms must be ready.", highlight: "The rooms must be ready.", body: "In 2028 the government ends the national exam at the end of primary school. We expect many more students to move on to **secondary school**, so we build there first.", photoFile: PH.dabilSec, photoPosition: "center 45%" },
        { layout: "cta", theme: "blue", eyebrow: "Thank you", title: "You helped lay these blocks.", highlight: "lay these blocks.", photoFile: PH.dohom, photoPosition: "center 62%", actions: [
          { icon: "heart", title: "Follow Karimu", text: "See the classrooms finished." },
          { icon: "share", title: "Share", text: "Send this to someone who believes in education." },
        ] },
      ],
      pt: {
        title: "Três escolas secundárias, paredes subindo",
        copy: `Salas de aula novas estão sendo construídas em três escolas secundárias: Dohom Secondary, em Arri, e Dabil Secondary e Maganjwa Secondary, em Dabil. 🧱

Por que começar pelo ensino secundário? Em 2028, o governo acaba com o exame nacional do fim do ensino primário. Mais alunos vão seguir para o secundário, e as salas precisam estar prontas.

As próximas: Tsaayo Secondary, quando o alojamento estudantil ficar pronto, e Ayalagaya Secondary and High School, quando a ampliação da cozinha terminar.

Obrigado a todos que tornaram isso possível. Acompanhe as paredes subindo.`,
        cta: "Acompanhe as salas de aula ficarem prontas",
        hashtags: ["#Karimu", "#Tanzânia", "#Educação", "#EnsinoSecundário", "#ComunidadeLidera", "#Manyara", "#HistóriasDeImpacto"],
        altText: "Paredes de blocos de concreto de salas de aula novas subindo na Maganjwa Secondary School, em Dabil, na Tanzânia; os slides listam as obras de salas de aula nas escolas secundárias de Dohom, Dabil e Maganjwa.",
        slides: [
          { layout: "cover", badge: "Em obra", eyebrow: "Salas do ensino secundário", title: "Três escolas. As paredes estão subindo.", highlight: "As paredes estão subindo.", subtitle: "Maganjwa Secondary School, Dabil, novembro de 2026.", photoFile: PH.maganjwa, photoPosition: "center 40%" },
          { layout: "numbered", theme: "navy", eyebrow: "Onde estamos construindo", title: "Três escolas agora. Duas depois.", highlight: "Duas depois.", items: [
            { title: "Dohom Secondary · Arri", text: "Salas de aula novas em construção." },
            { title: "Dabil Secondary · Dabil", text: "Salas de aula novas em construção." },
            { title: "Maganjwa Secondary · Dabil", text: "Salas de aula novas em construção." },
            { title: "Tsaayo Secondary · Arri", text: "Começa quando o alojamento estudantil ficar pronto." },
            { title: "Ayalagaya Secondary · Ayalagaya", text: "Começa quando a ampliação da cozinha terminar." },
          ] },
          { layout: "photo-text", theme: "white", eyebrow: "Por que o secundário", title: "Mais alunos estão chegando. As salas precisam estar prontas.", highlight: "As salas precisam estar prontas.", body: "Em 2028, o governo acaba com o exame nacional do fim do ensino primário. Esperamos muito mais alunos seguindo para o **ensino secundário**, então construímos lá primeiro.", photoFile: PH.dabilSec, photoPosition: "center 45%" },
          { layout: "cta", theme: "blue", eyebrow: "Obrigado", title: "Você ajudou a assentar esses blocos.", highlight: "assentar esses blocos.", photoFile: PH.dohom, photoPosition: "center 62%", actions: [
            { icon: "heart", title: "Siga a Karimu", text: "Veja as salas de aula prontas." },
            { icon: "share", title: "Compartilhe", text: "Mande para alguém que acredita na educação." },
          ] },
        ],
      },
    }),

    // ================================================= Karimu Impact Stories (2)
    post({
      id: "w261130-2", pillar: "Karimu Impact Stories", format: "Single Image", kformat: "square", size: "square",
      title: "Biochar: 4,550 Farmers This Season", funnelStage: "Trust", persona: "Global Citizen, Philanthropic Investor", program: "Income — biochar",
      copy: `4,550 farmers are taking part in the biochar program this 2026/27 season. That is more than double the 2,244 farmers of last season. 🌱

Biochar is made by farmers themselves: crop waste is burned slowly in a pit and turned into charcoal that goes back into the soil.

In the photo, farmers in Ayalagaya show visitors how it's done.

Share this with someone who cares about how food is grown.`,
      cta: "Share with someone who cares about farming",
      hashtags: ["#Karimu", "#Tanzania", "#Biochar", "#Farmers", "#CommunityLed", "#Agriculture"],
      visual: "Square 1:1, photo-headline: farmers at the biochar pit, headline with the figure, one line comparing with last season.",
      assets: "Library photo: farmers demonstrating a biochar pit to visitors, Ayalagaya, 23 Sep 2026 (Drive > organized Sept 2026 folder > Biochar 2026).",
      altText: "Two farmers stand by a burning biochar pit while a group of visitors watches, among banana plants in Ayalagaya, Tanzania.",
      notes: "4,550 farmers in the 2026/27 cycle, 'more than double' [NL Oct-26]; 2,244 farmers in 2025/26 [NL Jul-26]. Replaces the retired July plan of 4,242 — the seed post 'p17 · 4,242 Farmers, One Cycle' still uses the retired figure and should be revised or removed. No per-ward split was printed in October, so none is given. ⚠ The one-line description of how biochar is made is general background, not a facts-file figure — confirm with the Income team that it matches Karimu's method. Farmers in the photo are not named; confirm consent to be shown.",
      slides: [{ layout: "photo-headline", theme: "navy", badge: "Biochar", badgeIcon: "sprout", eyebrow: "2026/27 season", title: "4,550 farmers. More than double.", highlight: "More than double.", subtitle: "Last season: 2,244. Ayalagaya, September 2026.", photoFile: PH.biochar, photoPosition: "center 40%" }],
      pt: {
        title: "Biochar: 4.550 agricultores nesta safra",
        copy: `4.550 agricultores participam do programa de biochar nesta safra 2026/27. É mais que o dobro dos 2.244 agricultores da safra passada. 🌱

O biochar é feito pelos próprios agricultores: restos da colheita queimam devagar numa cova e viram carvão, que volta para o solo.

Na foto, agricultores de Ayalagaya mostram para visitantes como se faz.

Compartilhe com alguém que se importa com a forma como o alimento é cultivado.`,
        cta: "Compartilhe com quem se importa com a agricultura",
        hashtags: ["#Karimu", "#Tanzânia", "#Biochar", "#Agricultores", "#ComunidadeLidera", "#Agricultura"],
        altText: "Dois agricultores ao lado de uma cova de biochar em chamas, enquanto um grupo de visitantes observa, entre bananeiras em Ayalagaya, na Tanzânia.",
        slides: [{ layout: "photo-headline", theme: "navy", badge: "Biochar", badgeIcon: "sprout", eyebrow: "Safra 2026/27", title: "4.550 agricultores. Mais que o dobro.", highlight: "Mais que o dobro.", subtitle: "Safra passada: 2.244. Ayalagaya, setembro de 2026.", photoFile: PH.biochar, photoPosition: "center 40%" }],
      },
    }),

    // ================================================= Karimu Talks
    post({
      id: "w261130-3", pillar: "Karimu Talks", format: "Quote card", kformat: "single", size: "feed", flagged: true,
      title: "Karimu Talks: Nelson Mattos", funnelStage: "Trust", persona: "Compassionate Contributor, Philanthropic Investor", program: "Karimu Talks — leadership",
      copy: `"You have proven time and again that poverty eradication is not just a dream, but a tangible, achievable reality."

Nelson Mattos, Karimu's Chief Operating Officer, closing his October 2026 letter to supporters. 💬

He wrote it after a year that brought almost five times more water into Arri's system and new classrooms rising in Arri and Dabil.

Follow for more from the people behind the work.`,
      cta: "Follow for more Karimu Talks",
      hashtags: ["#Karimu", "#KarimuTalks", "#Tanzania", "#EndPoverty", "#CommunityLed"],
      visual: "Single image 4:5, quote layout: portrait of Nelson Mattos on top, the quote, name and role.",
      assets: "ASSET NEEDED: portrait of Nelson Mattos (head and shoulders, ideally in the field in Tanzania, 2026). The Drive photos checked this run did not work: the 'Strategy meeting with Nelson' set does not clearly show him, and the March 2026 photo with Daniel and Shau was taken at a memorial gathering.",
      altText: "Quote card: 'You have proven time and again that poverty eradication is not just a dream, but a tangible, achievable reality.' — Nelson Mattos, Chief Operating Officer, Karimu.",
      notes: "Quote verbatim from the closing of the October 2026 COO newsletter ('2026-10-COO', A Personal Closing) [NL Oct-26]; in the original it is addressed to donors. Portuguese is a faithful translation. Almost fivefold increase in water into the Arri system; classrooms under construction at Dohom, Dabil and Maganjwa Secondary [NL Oct-26]. Nelson Mattos is on the named-people list; confirm consent to use the quote on social media and that the title 'Chief Operating Officer' is current. Needs a portrait before publishing.",
      slides: [{ layout: "quote", theme: "navy", eyebrow: "Karimu Talks", quote: "You have proven time and again that poverty eradication is not just a dream, but a tangible, achievable reality.", name: "Nelson Mattos", role: "Chief Operating Officer, Karimu", photoBrief: "ASSET NEEDED: portrait of Nelson Mattos, head and shoulders, in the field in Tanzania", photoPosition: "center 20%" }],
      pt: {
        title: "Karimu Talks: Nelson Mattos",
        copy: `"Vocês provaram, vez após vez, que erradicar a pobreza não é só um sonho, mas uma realidade concreta e possível."

Nelson Mattos, diretor de operações (COO) da Karimu, no fechamento da carta de outubro de 2026 aos apoiadores. 💬

Ele escreveu isso depois de um ano em que o sistema de água de Arri passou a receber quase cinco vezes mais água e salas de aula novas começaram a subir em Arri e Dabil.

Siga para ver mais das pessoas por trás do trabalho.`,
        cta: "Siga para mais Karimu Talks",
        hashtags: ["#Karimu", "#KarimuTalks", "#Tanzânia", "#FimDaPobreza", "#ComunidadeLidera"],
        altText: "Cartão de citação: 'Vocês provaram, vez após vez, que erradicar a pobreza não é só um sonho, mas uma realidade concreta e possível.' — Nelson Mattos, diretor de operações da Karimu.",
        slides: [{ layout: "quote", theme: "navy", eyebrow: "Karimu Talks", quote: "Vocês provaram, vez após vez, que erradicar a pobreza não é só um sonho, mas uma realidade concreta e possível.", name: "Nelson Mattos", role: "Diretor de operações (COO), Karimu", photoBrief: "FOTO NECESSÁRIA: retrato de Nelson Mattos, rosto e ombros, em campo na Tanzânia", photoPosition: "center 20%" }],
      },
    }),

    // ================================================= Karimu Transformed Volunteers
    post({
      id: "w261130-4", pillar: "Karimu Transformed Volunteers", format: "Carousel", kformat: "carousel", size: "feed", flagged: true,
      title: "One Week, About 40 Volunteers", funnelStage: "Attract", persona: "Adventure Philanthropist", program: "Volunteer trips — September 2026",
      copy: `About 40 volunteers from Brazil spent one week in September working alongside the community. 🇧🇷🇹🇿

They taught oral hygiene in all 18 primary schools, checked all 320+ water points in Arri and Ayalagaya, helped build the kitchen expansion at Ayalagaya Secondary, led leadership training for girls from Tsaayo and Dohom Secondary, and gave computer training to teachers in all three wards.

And they did it with music the whole way.

Want to join a trip? Learn more about our volunteer program through the link in bio.`,
      cta: "Learn more about our volunteer program",
      hashtags: ["#Karimu", "#Tanzania", "#Volunteering", "#VolunteerTrip", "#CommunityLed", "#Brasil"],
      visual: "Carousel 4:5, 3 slides: cover (volunteer teaching a classroom to brush) → what one week looked like (5 icon rows) → invitation to join (classroom brushing along).",
      assets: "Library photos: dental outreach at Dareda Kati Primary, Ayalagaya, 28 Sep 2026 (Drive > organized Sept 2026 folder > Dental Health Outreach).",
      altText: "A volunteer in a white coat shows a classroom of primary students how to brush their teeth at Dareda Kati Primary School; slides list what about 40 volunteers did in one week.",
      notes: "About 40 Brazilian volunteers, one week in September 2026; leadership training for female students from Tsaayo and Dohom Secondary; kitchen expansion at Ayalagaya Secondary; maintenance checks on all 320+ water points across Arri and Ayalagaya; computer training for teachers across Arri, Ayalagaya and Dabil; oral hygiene in all 18 primary schools [NL Oct-26]. Last week's volunteer post (w261123-3) covered the mural from the same trip, so this one avoids it. ⚠ The volunteer in the photos is not named: confirm consent and name before publishing. Children are not named. The Reel and Short this week (v261130-reel / v261130-short) reinforce this post.",
      slides: [
        { layout: "cover", badge: "Volunteers", eyebrow: "September 2026", title: "One week. About 40 volunteers.", highlight: "About 40 volunteers.", subtitle: "A tooth-brushing lesson at Dareda Kati Primary School, Ayalagaya.", photoFile: PH.brush1, photoPosition: "center 55%" },
        { layout: "icon-list", theme: "white", eyebrow: "What one week looked like", title: "Side by side with the community.", highlight: "with the community.", items: [
          { icon: "health", color: "green", title: "Oral hygiene", text: "Lessons in all 18 primary schools." },
          { icon: "drop", color: "blue", title: "Water point checks", text: "All 320+ water points in Arri and Ayalagaya." },
          { icon: "home", color: "orange", title: "Kitchen expansion", text: "Helped build it at Ayalagaya Secondary School." },
          { icon: "people", color: "purple", title: "Girls' leadership", text: "Training for students from Tsaayo and Dohom Secondary." },
          { icon: "book", color: "teal", title: "Computer training", text: "For teachers in Arri, Ayalagaya and Dabil." },
        ] },
        { layout: "cta", theme: "blue", eyebrow: "Join a trip", title: "Your week could be next.", highlight: "could be next.", photoFile: PH.brush3, photoPosition: "center 60%", actions: [
          { icon: "heart", title: "Learn more", text: "Our volunteer program, link in bio." },
          { icon: "share", title: "Share", text: "Tag someone who should come with you." },
        ] },
      ],
      pt: {
        title: "Uma semana, cerca de 40 voluntários",
        copy: `Cerca de 40 voluntários do Brasil passaram uma semana em setembro trabalhando lado a lado com a comunidade. 🇧🇷🇹🇿

Deram aulas de higiene bucal nas 18 escolas primárias, verificaram todos os mais de 320 pontos de água de Arri e Ayalagaya, ajudaram a construir a ampliação da cozinha da Ayalagaya Secondary, conduziram uma capacitação de liderança para meninas da Tsaayo e da Dohom Secondary e deram aulas de informática para professores das três regiões.

E fizeram tudo isso com música o tempo todo.

Quer participar de uma viagem? Saiba mais sobre o nosso programa de voluntariado pelo link na bio.`,
        cta: "Saiba mais sobre o programa de voluntariado",
        hashtags: ["#Karimu", "#Tanzânia", "#Voluntariado", "#ViagemVoluntária", "#ComunidadeLidera", "#Brasil"],
        altText: "Uma voluntária de jaleco branco mostra a uma turma do ensino primário como escovar os dentes na Dareda Kati Primary School; os slides listam o que cerca de 40 voluntários fizeram em uma semana.",
        slides: [
          { layout: "cover", badge: "Voluntários", eyebrow: "Setembro de 2026", title: "Uma semana. Cerca de 40 voluntários.", highlight: "Cerca de 40 voluntários.", subtitle: "Uma aula de escovação na Dareda Kati Primary School, Ayalagaya.", photoFile: PH.brush1, photoPosition: "center 55%" },
          { layout: "icon-list", theme: "white", eyebrow: "Como foi a semana", title: "Lado a lado com a comunidade.", highlight: "com a comunidade.", items: [
            { icon: "health", color: "green", title: "Higiene bucal", text: "Aulas nas 18 escolas primárias." },
            { icon: "drop", color: "blue", title: "Pontos de água", text: "Os mais de 320 pontos de Arri e Ayalagaya verificados." },
            { icon: "home", color: "orange", title: "Ampliação da cozinha", text: "Ajudaram a construir na Ayalagaya Secondary School." },
            { icon: "people", color: "purple", title: "Liderança de meninas", text: "Capacitação para alunas da Tsaayo e da Dohom Secondary." },
            { icon: "book", color: "teal", title: "Informática", text: "Para professores de Arri, Ayalagaya e Dabil." },
          ] },
          { layout: "cta", theme: "blue", eyebrow: "Venha com a gente", title: "A próxima semana pode ser a sua.", highlight: "pode ser a sua.", photoFile: PH.brush3, photoPosition: "center 60%", actions: [
            { icon: "heart", title: "Saiba mais", text: "Programa de voluntariado, link na bio." },
            { icon: "share", title: "Compartilhe", text: "Marque quem deveria ir com você." },
          ] },
        ],
      },
    }),

    // ================================================= Shorts & Reels
    post({
      id: "w261130-5", pillar: "Shorts & Reels", format: "Reel", kformat: "reel-cover", size: "story",
      title: "Reel: The Chicken Project, Now Laying Eggs", funnelStage: "Attract", persona: "Global Citizen", program: "Income — chicken project",
      copy: `Comment and share! We need your engagement to keep fighting extreme poverty. 🐔

The Chicken Project relaunched in 2026, focused only on egg production. To join, families take part in the entrepreneurship program and belong to a savings group.

Five groups are running now, and the group in Dohom village already has chickens laying eggs and bringing in good revenue.`,
      cta: "Comment and share",
      hashtags: ["#Karimu", "#Tanzania", "#ChickenProject", "#Entrepreneurship", "#CommunityLed", "#Reels"],
      visual: "Reel 9:16, 15–25s. Hook (0–2s): chicks in the brooder. Cuts: feeding, a farmer collecting eggs, the savings group meeting. Burned-in captions. End card: follow.",
      assets: "Cover: library photo of chicks in a brooder at a family chicken farm in Ayalagaya (27 Sep 2026). ASSET NEEDED: clips of the Dohom village chicken group with eggs (Arri) — none on the Drive yet; the Ayalagaya clips found this week (≤10 MB) are posed group shots, not usable as Reel footage.",
      altText: "Young chicks gather around feeders and a water dispenser inside a brooder at a family chicken farm in Ayalagaya, Tanzania.",
      notes: "Relaunched Q2 2026, egg production only; entry requires the entrepreneurship program and savings-group membership [NL Jul-26]. Five groups running; the Dohom village group's chickens are laying and generating good revenue [NL Oct-26]. The cover photo is from Ayalagaya, not Dohom: the subtitle says so and the copy does not tie the photo to Dohom. The Drive folder for these photos has a sensitive name; it is not repeated anywhere in the post.",
      slides: [{ layout: "reel-cover", theme: "navy", title: "Five groups. The eggs are coming in.", highlight: "The eggs are coming in.", subtitle: "The Chicken Project, 2026. Pictured: Ayalagaya.", photoFile: PH.chicks, photoPosition: "90% 60%" }],
      pt: {
        title: "Reel: o projeto de galinhas já está produzindo ovos",
        copy: `Comente e compartilhe! Precisamos do seu engajamento para continuar lutando contra a pobreza extrema. 🐔

O projeto de galinhas recomeçou em 2026, focado só na produção de ovos. Para participar, as famílias fazem o programa de empreendedorismo e participam de um grupo de poupança.

Cinco grupos estão funcionando, e o grupo da vila de Dohom já tem galinhas botando ovos e gerando uma boa renda.`,
        cta: "Comente e compartilhe",
        hashtags: ["#Karimu", "#Tanzânia", "#ProjetoGalinhas", "#Empreendedorismo", "#ComunidadeLidera", "#Reels"],
        altText: "Pintinhos reunidos em volta de comedouros e de um bebedouro, dentro de uma criadeira numa pequena granja familiar em Ayalagaya, na Tanzânia.",
        slides: [{ layout: "reel-cover", theme: "navy", title: "Cinco grupos. Os ovos estão chegando.", highlight: "Os ovos estão chegando.", subtitle: "Projeto de galinhas, 2026. Na foto: Ayalagaya.", photoFile: PH.chicks, photoPosition: "90% 60%" }],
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
