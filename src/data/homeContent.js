export const serviceCards = [
  {
    number: "01",
    title: "Movement assessment",
    description: "A thoughtful starting point to understand movement goals, daily demands, and what support may be useful.",
    icon: "scan",
  },
  {
    number: "02",
    title: "Hands-on care",
    description: "Individual treatment approaches can be shaped around each person’s needs and the centre’s confirmed services.",
    icon: "hand",
  },
  {
    number: "03",
    title: "Guided rehabilitation",
    description: "Progressive movement and strength work can help people build confidence as they return to everyday activity.",
    icon: "activity",
  },
  {
    number: "04",
    title: "Return to activity",
    description: "A considered path back to the movements, routines, and activities that matter to each person.",
    icon: "arrow",
  },
]

export const careSteps = [
  { number: "01", title: "Understand", detail: "Begin with a conversation about goals, movement, and the reason for seeking support." },
  { number: "02", title: "Personalize", detail: "Shape an approach around the individual, their priorities, and confirmed clinical guidance." },
  { number: "03", title: "Rebuild", detail: "Work through a progressive rehabilitation plan at a pace that feels considered and clear." },
  { number: "04", title: "Move forward", detail: "Review progress and plan the next steps toward day-to-day movement and activity." },
]

function responsivePhoto(url, widths, sizes) {
  const imageAtWidth = (width) => url.replace(/w=\d+/, `w=${width}`)
  return {
    src: imageAtWidth(widths[widths.length - 1]),
    srcSet: widths.map((width) => `${imageAtWidth(width)} ${width}w`).join(", "),
    sizes,
  }
}

export const homePhotos = {
  hero: responsivePhoto(
    "https://images.pexels.com/photos/20860593/pexels-photo-20860593/free-photo-of-physiotherapist-instructing-a-patient-on-how-to-exercise.jpeg?auto=compress&cs=tinysrgb&w=1600",
    [640, 960, 1440],
    "(min-width: 1024px) 42vw, (min-width: 768px) 46vw, 90vw",
  ),
  introduction: responsivePhoto(
    "https://images.pexels.com/photos/20860582/pexels-photo-20860582/free-photo-of-physiotherapist-and-patient-exercising.jpeg?auto=compress&cs=tinysrgb&w=1200",
    [480, 800, 1200],
    "(min-width: 768px) 40vw, 90vw",
  ),
  training: responsivePhoto(
    "https://images.pexels.com/photos/20860620/pexels-photo-20860620.jpeg?auto=compress&cs=tinysrgb&w=1000",
    [480, 760, 1000],
    "(min-width: 1024px) 38vw, (min-width: 640px) 45vw, 90vw",
  ),
  studio: responsivePhoto(
    "https://images.pexels.com/photos/20860579/pexels-photo-20860579/free-photo-of-physiotherapist-working-with-patient.jpeg?auto=compress&cs=tinysrgb&w=1400",
    [640, 960, 1400],
    "(min-width: 1024px) 55vw, 90vw",
  ),
}

