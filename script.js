const pages = [
  {
    number: 1,
    className: "page-01",
    image: "COMPLETA.png",
    alt: "Camila Fagre",
    width: 1920,
    height: 1080,
    hotspots: [],
  },
  {
    number: 2,
    className: "page-02",
    image: "intro.png",
    alt: "Introduccion",
    width: 1920,
    height: 1080,
    hotspots: [],
  },
  {
    number: 3,
    className: "page-03",
    image: "mini.png",
    alt: "Camila Fagre nina",
    width: 1920,
    height: 1080,
    hotspots: [],
  },
  {
    number: 4,
    className: "page-04",
    image: "directorio.png",
    alt: "Directorio",
    width: 1920,
    height: 1080,
    anchor: "tabla-contenidos",
    anchorY: 0,
    hotspots: [
      {
        x: 37,
        y: 31,
        width: 22,
        height: 10,
        targetPage: 5,
        label: "Ir a Sobre mi",
      },
      {
        x: 45,
        y: 40,
        width: 28,
        height: 10,
        href: "#campanas",
        label: "Ir a Campanas",
        newTab: false,
      },
      {
        x: 31,
        y: 50,
        width: 26,
        height: 9,
        href: "#estrategia",
        label: "Ir a Estrategia",
        newTab: false,
      },
      {
        x: 44,
        y: 59,
        width: 29,
        height: 10,
        href: "#proyectos",
        label: "Ir a Proyectos",
        newTab: false,
      },
      {
        x: 36,
        y: 68,
        width: 31,
        height: 10,
        href: "#contacto",
        label: "Ir a Contacto",
        newTab: false,
      },
    ],
  },
  ...Array.from({ length: 20 }, (_, index) => {
    const number = index + 5;

    return {
      number,
      className: `page-${String(number).padStart(2, "0")}`,
      image: getPageImage(number),
      alt: `Pagina ${number}`,
      width: getPageWidth(number),
      height: getPageHeight(number),
      anchor:
        number === 8
          ? "campanas"
          : number === 14
            ? "estrategia"
            : number === 19
              ? null
            : number === 20
              ? "proyectos"
              : number === 24
                ? "contacto"
              : null,
      anchorY: 0,
      hotspots:
        number === 5
          ? [
              {
                x: 22.5,
                y: 78.5,
                width: 20,
                height: 8,
                href: "CURRICULUMVITAE.pdf",
                label: "Descargar CV",
              },
            ]
          : number === 8
            ? [
                {
                  x: 24,
                  y: 27,
                  width: 48,
                  height: 7,
                  targetPage: 9,
                  label: "Ir a Havana Club",
                },
                {
                  x: 31,
                  y: 38.5,
                  width: 48,
                  height: 6,
                  targetPage: 10,
                  label: "Ir a MamaMatcha",
                },
                {
                  x: 35,
                  y: 48,
                  width: 42,
                  height: 6,
                  targetPage: 11,
                  label: "Ir a Crunchies",
                },
                {
                  x: 38,
                  y: 58.5,
                  width: 42,
                  height: 6,
                  targetPage: 12,
                  label: "Ir a Rawayana",
                },
                {
                  x: 25,
                  y: 66,
                  width: 62,
                  height: 6.5,
                  targetPage: 13,
                  label: "Ir a Domino's Pizza",
                },
              ]
            : number === 9
              ? [
                  {
                    x: 3,
                    y: 81,
                    width: 24,
                    height: 9,
                    href: "https://canva.link/3h8xf8qa8kqqdjv",
                    label: "Ver presentacion completa de Havana Club",
                  },
                  {
                    x: 10,
                    y: 84,
                    width: 80,
                    height: 10,
                    href: "https://canva.link/3h8xf8qa8kqqdjv",
                    label: "Abrir presentacion de Havana Club",
                  },
                ]
              : number === 10
                ? [
                    {
                      x: 5,
                      y: 87.5,
                      width: 25,
                      height: 8,
                      href: "https://canva.link/4rma74bverxz1pj",
                      label: "Ver presentacion completa de MamaMatcha",
                    },
                    {
                      x: 10,
                      y: 88.5,
                      width: 82,
                      height: 10.5,
                      href: "https://canva.link/4rma74bverxz1pj",
                      label: "Abrir presentacion de MamaMatcha",
                    },
                  ]
                : number === 11
                  ? [
                      {
                        x: 22,
                        y: 81,
                        width: 56,
                        height: 3,
                        href: "https://canva.link/m6m4m3gu3ic33n5",
                        label: "Ver presentacion completa de Crunchies",
                      },
                      {
                        x: 7,
                        y: 83,
                        width: 86,
                        height: 11,
                        href: "https://canva.link/m6m4m3gu3ic33n5",
                        label: "Abrir presentacion de Crunchies",
                      },
                    ]
                  : number === 12
                    ? [
                        {
                          x: 12,
                          y: 55,
                          width: 78,
                          height: 35,
                          href: "https://youtu.be/EG01vUWrB10",
                          label: "Abrir video de Rawayana",
                        },
                      ]
                    : number === 14
                      ? [
                          {
                            x: 28,
                            y: 33.5,
                            width: 44,
                            height: 8,
                            targetPage: 15,
                            label: "Ir a Sprite",
                          },
                          {
                            x: 34,
                            y: 44.5,
                            width: 38,
                            height: 8,
                            targetPage: 16,
                            label: "Ir a Mahou",
                          },
                          {
                            x: 25,
                            y: 56.5,
                            width: 58,
                            height: 8,
                            targetPage: 17,
                            label: "Ir a Vermut Lustau",
                          },
                          {
                            x: 33,
                            y: 69.5,
                            width: 34,
                            height: 8,
                            targetPage: 19,
                            label: "Ir a Forbes",
                          },
                        ]
                      : number === 15
                        ? [
                            {
                              x: 6,
                              y: 13,
                              width: 88,
                              height: 14,
                              href: "https://youtu.be/_1auQzb5cDc?si=7AwaH4SgiYgnnrtC",
                              label: "Abrir video de Sprite",
                            },
                            {
                              x: 4,
                              y: 84,
                              width: 28,
                              height: 8,
                              href: "https://canva.link/2k92ov2loxbscl2",
                              label: "Ver campana 360 de Sprite",
                            },
                            {
                              x: 17,
                              y: 86,
                              width: 74,
                              height: 10,
                              href: "https://canva.link/2k92ov2loxbscl2",
                              label: "Abrir campana 360 de Sprite",
                            },
                          ]
                        : number === 16
                          ? [
                              {
                                x: 2,
                                y: 28,
                                width: 96,
                                height: 20,
                                href: "https://youtu.be/rReg-OfWrXY?si=HE8OXiYAj7swrIrm",
                                label: "Abrir video de Mahou",
                              },
                              {
                                x: 7,
                                y: 69,
                                width: 86,
                                height: 18,
                                href: "https://canva.link/yq2pix45ctb5m8w",
                                label: "Abrir presentacion de Mahou",
                              },
                              {
                                x: 30,
                                y: 90,
                                width: 40,
                                height: 4,
                                href: "https://canva.link/yq2pix45ctb5m8w",
                                label: "Ver presentacion de Mahou",
                              },
                            ]
                          : number === 18
                            ? [
                                {
                                  x: 8,
                                  y: 69,
                                  width: 84,
                                  height: 19,
                                  href: "https://canva.link/ia1h0t9w4wvpoj6",
                                  label: "Abrir presentacion de Vermut Lustau",
                                },
                                {
                                  x: 58,
                                  y: 66,
                                  width: 32,
                                  height: 7,
                                  href: "https://canva.link/ia1h0t9w4wvpoj6",
                                  label: "Ver presentacion de Vermut Lustau",
                                },
                              ]
                            : number === 19
                              ? [
                                  {
                                    x: 6,
                                    y: 82,
                                    width: 88,
                                    height: 11,
                                    href: "https://canva.link/fcx48h2hqef3ho3",
                                    label: "Abrir presentacion de Forbes",
                                  },
                                  {
                                    x: 34,
                                    y: 94,
                                    width: 32,
                                    height: 3,
                                    href: "https://canva.link/fcx48h2hqef3ho3",
                                    label: "Ver presentacion de Forbes",
                                  },
                                ]
                              : number === 20
                                ? [
                                    {
                                      x: 22,
                                      y: 41,
                                      width: 58,
                                      height: 12,
                                      targetPage: 21,
                                      label: "Ir a Prototipo web",
                                    },
                                    {
                                      x: 30,
                                      y: 53,
                                      width: 50,
                                      height: 12,
                                      targetPage: 23,
                                      label: "Ir a Revista impresa",
                                    },
                                    {
                                      x: 19,
                                      y: 68,
                                      width: 68,
                                      height: 11,
                                      targetPage: 22,
                                      label: "Ir a Tapas magazine",
                                    },
                                  ]
                                : number === 21
                                  ? [
                                      {
                                        x: 4,
                                        y: 33,
                                        width: 92,
                                        height: 40,
                                        href: "https://alejandra-fagre-portfolio.netlify.app/",
                                        label: "Abrir prototipo web",
                                      },
                                      {
                                        x: 10,
                                        y: 74,
                                        width: 80,
                                        height: 5,
                                        href: "https://alejandra-fagre-portfolio.netlify.app/",
                                        label: "Descubrir experiencia completa",
                                      },
                                    ]
                                  : number === 23
                                    ? [
                                        {
                                          x: 6,
                                          y: 71,
                                          width: 88,
                                          height: 19,
                                          href: "https://youtube.com/shorts/4TBYqa40pow?si=mnqD-GbvMoJ1-5q5",
                                          label: "Ver revista completa",
                                        },
                                      ]
                                  : number === 24
                                    ? [
                                        {
                                          x: 47.7,
                                          y: 43.4,
                                          width: 4.5,
                                          height: 4.8,
                                          href: "https://www.linkedin.com/in/camila-fagre-85891a310/?skipRedirect=true",
                                          label: "Abrir perfil de LinkedIn",
                                          className: "linkedin-arrow",
                                          text: "\u2197",
                                        },
                                      ]
            : [],
      videos:
        number === 6
          ? [
              {
                src: "cerebro.webm",
                label: "Video cerebro",
                x: 70.5,
                y: 37,
                width: 47,
                rotate: -18,
                safariFrames: {
                  base: "cerebro-safari-frames/frame-",
                  count: 24,
                  extension: "png",
                  duration: 2400,
                },
              },
            ]
          : [],
      doll: number === 24,
    };
  }),
];

const brainSkillHotspots = [
  {
    className: "skill-hotspot-canva",
    postit: "canva.png",
    x: 39.5,
    y: 19.5,
    width: 8,
    height: 9,
  },
  {
    className: "skill-hotspot-capcut",
    postit: "capcut.png",
    x: 50,
    y: 17,
    width: 8,
    height: 8,
  },
  {
    className: "skill-hotspot-claude",
    postit: "codex.png",
    x: 57.5,
    y: 22,
    width: 8.5,
    height: 10,
  },
  {
    className: "skill-hotspot-adobe",
    postit: "adobe.png",
    x: 39.5,
    y: 30,
    width: 8.5,
    height: 9.5,
  },
  {
    className: "skill-hotspot-figma",
    postit: "figma.png",
    x: 50.5,
    y: 34,
    width: 8,
    height: 9,
  },
  {
    className: "skill-hotspot-codex",
    postit: "codex.png",
    x: 59,
    y: 39.5,
    width: 9,
    height: 9,
  },
  {
    className: "skill-hotspot-habilidades",
    postit: "habilidades.png",
    x: 30,
    y: 45,
    width: 18,
    height: 10,
  },
];

function getPageImage(number) {
  if (number === 5) {
    return "SOBREMI.png";
  }

  if (number === 6) {
    return "joseri.png";
  }

  if (number === 7) {
    return "antes.png";
  }

  if (number === 8) {
    return "osdi.png";
  }

  if (number === 9) {
    return "HAVANA.png";
  }

  if (number === 10) {
    return "PODAR.png";
  }

  if (number === 11) {
    return "crunchies.png";
  }

  if (number === 12) {
    return "rawayana.png";
  }

  if (number === 13) {
    return "ranfi.png";
  }

  if (number === 14) {
    return "mami.png";
  }

  if (number === 15) {
    return "rikon.png";
  }

  if (number === 16) {
    return "mahou (2).png";
  }

  if (number === 17) {
    return "vermut.png";
  }

  if (number === 18) {
    return "lustau.png";
  }

  if (number === 19) {
    return "forbes (2).png";
  }

  if (number === 20) {
    return "olivia.png";
  }

  if (number === 21) {
    return "web.png";
  }

  if (number === 22) {
    return "tapas.png";
  }

  if (number === 23) {
    return "revista.png";
  }

  if (number === 24) {
    return "pato.png";
  }

  return `${number}.png`;
}

function getPageWidth(number) {
  if (
    number === 5 ||
    number === 6 ||
    number === 7 ||
    number === 8 ||
    number === 9 ||
    number === 10 ||
    number === 11 ||
    number === 12 ||
    number === 13 ||
    number === 14 ||
    number === 15 ||
    number === 16 ||
    number === 17 ||
    number === 18 ||
    number === 19 ||
    number === 20 ||
    number === 21 ||
    number === 22 ||
    number === 23 ||
    number === 24
  ) {
    return 1366;
  }

  return 1920;
}

function getPageHeight(number) {
  if (number === 5) {
    return 991;
  }

  if (number === 6) {
    return 1322;
  }

  if (number === 7) {
    return 1272;
  }

  if (number === 8) {
    return 1777;
  }

  if (number === 9) {
    return 5911;
  }

  if (number === 10) {
    return 7261;
  }

  if (number === 11) {
    return 7768;
  }

  if (number === 12) {
    return 2061;
  }

  if (number === 13) {
    return 5640;
  }

  if (number === 14) {
    return 1777;
  }

  if (number === 15) {
    return 6711;
  }

  if (number === 16) {
    return 4051;
  }

  if (number === 17) {
    return 7333;
  }

  if (number === 18) {
    return 3772;
  }

  if (number === 19) {
    return 7234;
  }

  if (number === 20) {
    return 1777;
  }

  if (number === 21) {
    return 3201;
  }

  if (number === 22) {
    return 4403;
  }

  if (number === 23) {
    return 4217;
  }

  if (number === 24) {
    return 982;
  }

  return 1080;
}

/*
  Anade hotspots aqui usando porcentajes sobre la pagina completa.

  Ejemplo:
  pages[0].hotspots.push({
    x: 72,
    y: 84,
    width: 18,
    height: 8,
    href: "https://example.com",
    label: "Abrir proyecto",
  });

  Tambien puedes enlazar a una seccion interna:
  pages[0].hotspots.push({
    x: 4,
    y: 6,
    width: 12,
    height: 10,
    targetPage: 5,
    label: "Ir a pagina 5",
  });
*/

const portfolio = document.querySelector("#portfolio");

function renderPortfolio() {
  const fragment = document.createDocumentFragment();

  pages.forEach((page) => {
    const section = document.createElement("section");
    section.className = `page ${page.className}`;
    section.id = `page-${page.number}`;
    section.setAttribute("aria-label", page.alt);

    const media = document.createElement("div");
    media.className = "page__media";
    media.style.setProperty("--page-width", `${page.width}px`);
    media.style.setProperty("--image-ratio", String(page.height / page.width));

    let anchor = null;

    if (page.anchor) {
      anchor = document.createElement("div");
      anchor.className = "page__anchor";
      anchor.id = page.anchor;
      anchor.tabIndex = -1;
      anchor.style.setProperty("--anchor-offset", `${(page.height / page.width) * page.anchorY * 100}%`);
    }

    const image = createPageImage(page);

    const hotspots = document.createElement("div");
    hotspots.className = "page__hotspots";
    hotspots.setAttribute("aria-label", `Hotspots ${page.alt}`);

    const mediaOverlays = document.createElement("div");
    mediaOverlays.className = "page__overlays";

    page.videos?.forEach((video) => {
      mediaOverlays.appendChild(createVideoOverlay(video));
    });

    if (page.doll) {
      mediaOverlays.appendChild(createDollWrapper());
    }

    page.hotspots.forEach((hotspot, index) => {
      hotspots.appendChild(createHotspot(hotspot, page.number, index));
    });

    if (anchor) {
      media.append(anchor);
    }

    media.append(image, mediaOverlays, hotspots);
    section.append(media);
    fragment.append(section);
  });

  portfolio.append(fragment);
}

function createPageImage(page) {
  if (page.number === 7) {
    return createToggleImage(page);
  }

  const image = document.createElement("img");
  image.className = "page__image";
  image.src = page.image;
  image.alt = page.alt;
  image.width = page.width;
  image.height = page.height;
  image.loading = page.number === 1 ? "eager" : "lazy";
  image.decoding = "async";

  return image;
}

function createToggleImage(page) {
  const wrapper = document.createElement("button");
  wrapper.className = "toggle-image";
  wrapper.type = "button";
  wrapper.setAttribute("aria-label", "Abrir seccion");

  const before = document.createElement("img");
  before.className = "page__image toggle-image__before";
  before.src = "antes.png";
  before.alt = page.alt;
  before.width = 1366;
  before.height = 1272;
  before.loading = "lazy";
  before.decoding = "async";

  const after = document.createElement("img");
  after.className = "page__image toggle-image__after";
  after.src = "despues.png";
  after.alt = "";
  after.width = 1366;
  after.height = 1132;
  after.loading = "lazy";
  after.decoding = "async";

  const postit = createPostitImageWrapper();
  const skillHotspots = brainSkillHotspots.map(createBrainSkillHotspot);
  const skillPulses = brainSkillHotspots.map(createSkillHotspotPulse);

  wrapper.append(before, after, ...skillHotspots, ...skillPulses, postit);
  wrapper.addEventListener(
    "click",
    () => {
      wrapper.classList.add("is-open");
      wrapper.setAttribute("aria-label", "Seccion abierta");
    },
    { once: true }
  );

  return wrapper;
}

function createBrainSkillHotspot(item) {
  const button = document.createElement("button");
  button.className = `skill-hotspot ${item.className}`;
  button.type = "button";
  button.setAttribute("aria-label", "Abrir informacion");
  button.dataset.postit = item.postit;
  button.style.setProperty("--x", `${item.x}%`);
  button.style.setProperty("--y", `${item.y}%`);
  button.style.setProperty("--w", `${item.width}%`);
  button.style.setProperty("--h", `${item.height}%`);

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    showSkillPostit(button);
  });

  return button;
}

function createSkillHotspotPulse(item) {
  const pulse = document.createElement("span");
  pulse.className = "skill-hotspot-pulse";
  pulse.setAttribute("aria-hidden", "true");
  pulse.style.setProperty("--x", `${item.x + item.width * 0.5}%`);
  pulse.style.setProperty("--y", `${item.y + item.height * 0.5}%`);

  return pulse;
}

function createPostitImageWrapper() {
  const postit = document.createElement("div");
  postit.className = "postit-image-wrapper";
  postit.hidden = true;

  const close = document.createElement("button");
  close.className = "close-postit";
  close.type = "button";
  close.setAttribute("aria-label", "Cerrar");
  close.textContent = "x";

  const image = document.createElement("img");
  image.className = "postit-image";
  image.alt = "";

  close.addEventListener("click", (event) => {
    event.stopPropagation();
    postit.hidden = true;
    image.src = "";
  });

  postit.append(close, image);
  postit.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  return postit;
}

function showSkillPostit(button) {
  const wrapper = button.closest(".toggle-image");
  const postit = wrapper.querySelector(".postit-image-wrapper");
  const image = postit.querySelector(".postit-image");

  image.src = button.dataset.postit;
  postit.hidden = false;
}

function createHotspot(hotspot, pageNumber, index) {
  const link = document.createElement("a");
  link.className = `hotspot ${hotspot.className || ""}`.trim();
  link.href = hotspot.href || `#page-${hotspot.targetPage}`;
  link.setAttribute("aria-label", hotspot.label || `Hotspot ${index + 1} de pagina ${pageNumber}`);
  link.style.setProperty("--x", `${hotspot.x}%`);
  link.style.setProperty("--y", `${hotspot.y}%`);
  link.style.setProperty("--w", `${hotspot.width}%`);
  link.style.setProperty("--h", `${hotspot.height}%`);
  link.style.setProperty("--z", hotspot.zIndex || 1);

  if (hotspot.text) {
    link.textContent = hotspot.text;
  }

  if (hotspot.href && hotspot.newTab !== false) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  return link;
}

function createVideoOverlay(video) {
  if (shouldUseSafariTransparentFallback(video)) {
    return createSafariFrameOverlay(video);
  }

  const element = document.createElement("video");
  element.className = "cerebro-video";
  element.src = video.src;
  element.setAttribute("aria-label", video.label);
  element.autoplay = true;
  element.muted = true;
  element.loop = true;
  element.playsInline = true;
  element.setAttribute("autoplay", "");
  element.setAttribute("muted", "");
  element.setAttribute("loop", "");
  element.setAttribute("playsinline", "");
  element.preload = "auto";
  element.style.setProperty("--x", `${video.x}%`);
  element.style.setProperty("--y", `${video.y}%`);
  element.style.setProperty("--w", `${video.width}%`);
  element.style.setProperty("--rotate", `${video.rotate || 0}deg`);

  return element;
}

function shouldUseSafariTransparentFallback(video) {
  if (!video.safariFrames) {
    return false;
  }

  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android|crios|fxios|edg|opr).)*safari/i.test(ua);

  return isIOS || isSafari;
}

function createSafariFrameOverlay(video) {
  const frame = video.safariFrames;
  const element = document.createElement("img");
  element.className = "cerebro-video cerebro-video--safari";
  element.alt = video.label || "";
  element.decoding = "async";
  element.loading = "eager";
  element.setAttribute("aria-label", video.label);
  element.style.setProperty("--x", `${video.x}%`);
  element.style.setProperty("--y", `${video.y}%`);
  element.style.setProperty("--w", `${video.width}%`);
  element.style.setProperty("--rotate", `${video.rotate || 0}deg`);

  let index = 0;
  const frameDelay = frame.duration / frame.count;
  const getFrameSrc = (frameIndex) =>
    `${frame.base}${String(frameIndex).padStart(2, "0")}.${frame.extension}`;

  element.src = getFrameSrc(index);

  window.setInterval(() => {
    index = (index + 1) % frame.count;
    element.src = getFrameSrc(index);
  }, frameDelay);

  return element;
}

function createDollWrapper() {
  const wrapper = document.createElement("div");
  wrapper.className = "doll-wrapper";
  wrapper.setAttribute("aria-hidden", "true");

  const base = document.createElement("img");
  base.className = "doll-base";
  base.src = "nonito.png";
  base.alt = "";
  base.decoding = "async";
  base.loading = "lazy";

  const armLayer = document.createElement("div");
  armLayer.className = "doll-arm-layer";

  const arm = document.createElement("img");
  arm.className = "doll-arm";
  arm.src = "brazo.png";
  arm.alt = "";
  arm.decoding = "async";
  arm.loading = "lazy";

  armLayer.append(arm);
  wrapper.append(base, armLayer);

  return wrapper;
}

function restoreDollLayers() {
  const wrapper = document.querySelector(".doll-wrapper");

  if (!wrapper) {
    return;
  }

  const base = wrapper.querySelector(".doll-base");
  const arm = wrapper.querySelector(".doll-arm");
  const armLayer = wrapper.querySelector(".doll-arm-layer");

  [base, arm].forEach((image) => {
    if (!image) {
      return;
    }

    image.hidden = false;
    image.style.removeProperty("display");
    image.style.removeProperty("visibility");
    image.style.removeProperty("opacity");
  });

  if (arm) {
    arm.loading = "eager";
    arm.src = `brazo.png?restore=${Date.now()}`;
  }

  if (armLayer) {
    armLayer.style.animation = "none";
    void armLayer.offsetWidth;
    armLayer.style.removeProperty("animation");
  }
}

let dollRestoreTimer;

function scheduleDollRestore() {
  window.clearTimeout(dollRestoreTimer);
  dollRestoreTimer = window.setTimeout(restoreDollLayers, 50);
}

renderPortfolio();

window.addEventListener("pageshow", scheduleDollRestore);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    scheduleDollRestore();
  }
});

const stickyHeader = document.querySelector(".sticky-header");

function updateStickyHeader() {
  stickyHeader.classList.toggle("is-visible", window.scrollY > 24);
}

updateStickyHeader();
requestAnimationFrame(updateStickyHeader);
window.addEventListener("scroll", updateStickyHeader, { passive: true });

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href="#tabla-contenidos"]');

  if (!link) {
    return;
  }

  scrollToTableContents(event);
  link.blur();
});

document.addEventListener("click", (event) => {
  const openPostit = document.querySelector(".postit-image-wrapper:not([hidden])");

  if (!openPostit) {
    return;
  }

  const wrapper = openPostit.closest(".toggle-image");

  if (wrapper.contains(event.target)) {
    return;
  }

  openPostit.hidden = true;
  openPostit.querySelector(".postit-image").src = "";
});

function scrollToTableContents(event) {
  const target = document.querySelector("#tabla-contenidos");

  if (!target) {
    return;
  }

  event.preventDefault();
  window.history.pushState(null, "", "#tabla-contenidos");
  target.focus({ preventScroll: false });
  target.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}
