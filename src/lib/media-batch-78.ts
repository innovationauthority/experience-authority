import type { GuideMedia } from "./media";

const checkedOn = "2026-12-04";

type Photograph = Pick<
  GuideMedia,
  | "guideId"
  | "title"
  | "alt"
  | "photographer"
  | "sourceUrl"
  | "depiction"
  | "licenseName"
  | "licenseUrl"
> & { rationale: string };

function photograph({ rationale, ...photo }: Photograph): GuideMedia {
  return {
    ...photo,
    src: `/images/guides/${photo.guideId}.jpg`,
    rightsBasis: "documented_license",
    rightsCheckedOn: checkedOn,
    firstPublishedOn: checkedOn,
    visualReview: { outcome: "approved", checkedOn, rationale },
  };
}

export const mediaBatch78: readonly GuideMedia[] = [
  photograph({
    guideId: "miami-vizcaya-stone-barge-from-the-terrace",
    title: "Stone Barge at Vizcaya Museum and Gardens",
    alt: "Two obelisks rise from Vizcaya’s carved stone barge, with blue Biscayne Bay behind it.",
    photographer: "Daderot",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Barge,_by_Alexander_Stirling_Calder_-_Vizcaya_Museum_and_Gardens_-_Miami,_Florida_-_DSC08600.jpg",
    licenseName: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    rationale:
      "The view shows the whole breakwater from land. Both obelisks and the carved stonework remain visible in a narrow crop.",
    depiction:
      "Archive photograph from March 2017, taken from the shore at Vizcaya. Resized for web with responsive crops.",
  }),
  {
    guideId: "miami-calle-ocho-cafecito-and-cubano",
    src: "/images/guides/miami-calle-ocho-cafecito-and-cubano.jpg",
    title: "Versailles Restaurant - Calle Ocho Miami",
    alt: "Palm trees flank the freestanding Versailles sign on Calle Ocho in Miami.",
    photographer: "Phillip Pessar",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Versailles_Restaurant_-_Calle_Ocho_Miami.jpg",
    licenseName: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    rightsBasis: "documented_license",
    rightsCheckedOn: "2026-12-22",
    firstPublishedOn: "2026-12-04",
    visualReview: {
      outcome: "approved",
      checkedOn: "2026-12-22",
      rationale:
        "Palm trees flank the freestanding Versailles sign on Calle Ocho in Miami. A street view on colour film identifies the stop where the walk-up coffee window and dining room meet.",
    },
    depiction:
      "A street view on colour film identifies the stop where the walk-up coffee window and dining room meet. Resized for web and cropped responsively.",
  },
  photograph({
    guideId: "bologna-mercato-delle-erbe-from-stall-to-lunch",
    title: "Inside Bologna’s Mercato delle Erbe",
    alt: "Produce stalls and hanging signs line the central aisle under the metal roof of Mercato delle Erbe.",
    photographer: "Iacopobastia",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mercato_dall%27interno.JPG",
    licenseName: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    rationale:
      "This interior view keeps the actual market’s produce, aisle and roof in the same frame so the scene still reads in a compact crop.",
    depiction:
      "The produce hall in September 2015. The image documents the market rather than the current vendor line-up. Cropped and resized under CC BY-SA 4.0.",
  }),
  photograph({
    guideId: "bologna-read-how-a-musical-instrument-was-made",
    title: "Instruments in the Sala Boschereccia at Bologna’s Music Museum",
    alt: "Two harps stand in a glass case surrounded by painted trees and arches in Palazzo Sanguinetti.",
    photographer: "Enrico Tabellini / Museo della Musica",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Museomusicabosala1.jpg",
    licenseName: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    rationale:
      "The two instruments and the painted room both survive a narrow crop. The source page names the photographer and records permission reviewed by Wikimedia.",
    depiction:
      "An archive photograph of the museum’s first room. It illustrates the room and instruments rather than guaranteeing the current display. Resized for web and responsively cropped under CC BY-SA 3.0.",
  }),
  photograph({
    guideId: "quebec-city-read-the-river-in-two-museum-rooms",
    title: "Inside the Musée de la civilisation in Québec City",
    alt: "Daylight from a long glass wall crosses the museum’s open hall, with wide stairs rising on the left.",
    photographer: "Jeangagnon",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_de_la_civilisation_-_2022-11-20_-_01.jpg",
    licenseName: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    rationale:
      "The open hall and daylight are immediately legible at different sizes. The description identifies the building and keeps the photo distinct from the exhibition itself.",
    depiction:
      "The museum interior in November 2022. Resized for web and responsively cropped under CC BY-SA 4.0.",
  }),
  photograph({
    guideId: "quebec-city-cross-the-st-lawrence-to-levis",
    title: "Château Frontenac and the Lower Town seen from Lévis",
    alt: "The illuminated Château Frontenac sits above Québec’s Lower Town across the Saint Lawrence at dusk.",
    photographer: "Wilfredor",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Frontenac_lit_up_at_dusk%2C_seen_from_L%C3%A9vis.jpg",
    licenseName: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    rationale:
      "The dusk exposure separates the illuminated upper city from the low waterfront and keeps their relationship legible in a narrow crop.",
    depiction:
      "The view from the Lévis shore in October 2024. The timing and colour of the sky vary. Resized for web with responsive crops.",
  }),
  photograph({
    guideId: "fukuoka-follow-a-silk-thread-on-a-hakata-loom",
    title: "Loom inside the Former Miura Residence in Fukuoka",
    alt: "A wooden handloom stands in the former Hakata weaver’s townhouse beside wide windows and timber posts.",
    photographer: "Hirho",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Former_Miura_Residence_the_workshop_for_hakata-ori_Reisenmachi_Hakata-ku_Fukuoka_20240119.jpg",
    licenseName: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    rationale:
      "The real loom and the townhouse share the frame. The workshop is identifiable without relying on a candid portrait of an artisan.",
    depiction:
      "The workshop at the Hakata Machiya Folk Museum in January 2024. Resized for web and responsively cropped under CC BY-SA 4.0.",
  }),
  photograph({
    guideId: "fukuoka-eat-ramen-at-an-akasaka-yatai",
    title: "Preparing Hakata ramen at Yatai Keiji",
    alt: "A cook uses red chopsticks to prepare noodles at a stall counter set with bowls, ingredients and green vegetables.",
    photographer: "Ominae",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Hakata_Ramen_preparation_at_Yatai_Keiji.jpg",
    licenseName: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    rationale:
      "The photograph shows the activity at the actual stall, with the cook’s hands and bowls visible even when the sides are cropped.",
    depiction:
      "Ramen being prepared at Yatai Keiji in Akasaka in July 2019. The archive image documents the stall and does not establish its current pitch or menu. Resized for web and responsively cropped under CC BY-SA 4.0.",
  }),
];
