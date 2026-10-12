import { MATERIAL_DESCRIPTIONS } from "./home";

/**
 * Copy for /our-business/scrap-trading-processing (management-provided
 * wording). Photos are not added yet.
 */

const SHARED = new Set(Object.keys(MATERIAL_DESCRIPTIONS));

const RAW = {
  materials: {
    title: "Core material categories",
    items: [
      {
        title: "Ferrous Scrap",
        text: "Iron and steel scrap sourced from industrial, commercial and demolition streams. Each lot is inspected and segregated by type and grade before processing. Processed ferrous material is prepared for responsible downstream use.",
      },
      {
        title: "Non Ferrous Scrap",
        text: "Metals that contain no iron, including aluminium, copper, brass, lead and zinc. We sort and grade these materials to preserve their value and recovery potential. Approved material is processed to the requirements of the next stage of use.",
      },
      {
        title: "Aluminium Scrap",
        text: "Aluminium scrap is collected from approved sources and sorted by grade and alloy type. Sorting keeps the material suitable for processing and melting. Aluminium recovered this way can serve as feedstock for our aluminium ingot production.",
      },
      {
        title: "Copper Scrap",
        text: "Copper scrap includes Millberry copper wire, tubing and other copper-bearing material from approved sources. It is inspected and separated by quality so its recovery value is protected. Suitable material is processed for recovery and downstream use.",
      },
      {
        title: "HMS 1 & 2 and MS Scrap",
        text: "HMS 1 & 2 (Heavy Melting Scrap) and MS (Mild Steel) scrap supplied from Oman to steel mills and export buyers. Each lot is inspected and graded before dispatch.",
      },
      {
        title: "Brass Scrap",
        text: "Brass scrap is collected from industrial and commercial sources and segregated by type. Correct sorting keeps the alloy content clear for processing. Approved brass is prepared for recovery and for use as feedstock where suitable.",
      },
      {
        title: "Bronze Scrap",
        text: "Bronze scrap is collected from industrial and marine sources and segregated from brass and other alloys. Correct sorting keeps its alloy value for recovery and onward use.",
      },
      {
        title: "Lead Scrap",
        text: "Lead scrap is received from approved sources and handled under controlled procedures. It is sorted and processed to recover usable lead. Recovered material may be used as feedstock for our lead refining and ingot production.",
      },
      {
        title: "Zinc Scrap",
        text: "Zinc scrap is sourced from approved industrial streams and segregated by type. Clear separation keeps the material suitable for processing and recovery. Approved zinc is prepared for responsible downstream use.",
      },
      {
        title: "Stainless Steel",
        text: "Stainless steel scrap is identified and separated from other steel to retain its alloy value. Grading ensures it is processed and handled correctly. Sorted material is prepared for recovery and onward use.",
      },
      {
        title: "Aluminium Dross",
        text: "Aluminium dross is received from smelters and foundries and processed to recover the aluminium metal it contains. Recovered metal supports our aluminium recycling and ingot production.",
      },
      {
        title: "Cables",
        text: "Used and surplus cables are collected from industrial and commercial sources. They are processed to separate the metal content, such as copper and aluminium, from insulation. The recovered metal is returned to the supply chain.",
      },
      {
        title: "Motors",
        text: "Electric motors and similar equipment contain valuable metals such as copper and steel. We dismantle and sort them to recover these materials by type. Recovered metals are then prepared for further processing.",
      },
      {
        title: "Batteries",
        text: "Used batteries are received from approved sources and handled with care because of their hazardous content. Battery breaking and separation allows lead and other materials to be recovered. Recovered material supports responsible recycling and manufacturing.",
      },
      {
        title: "E Waste",
        text: "This category covers electrical components, equipment and offcuts that contain recoverable metals. Items are inspected and separated by material type. Approved metals are then processed for recovery.",
      },
      {
        title: "Radiator & Compressor Scrap",
        text: "Radiators and compressors from vehicles, plants and air-conditioning equipment are dismantled and sorted to recover copper, aluminium, brass and steel.",
      },
      {
        title: "Scrap Cars",
        text: "We buy scrap cars and end-of-life vehicles in Oman, which are dismantled and sorted so the metal can be recovered.",
      },
      {
        title: "Nickel Cadmium & Lithium Battery Scrap",
        text: "Nickel cadmium and lithium battery scrap is received from approved sources and handled under controlled procedures so the metals and materials can be recovered safely.",
      },
      {
        title: "Demolition Scrap",
        text: "Metal recovered from demolition and dismantling projects, often in mixed form. We sort and process it into ferrous and non ferrous streams. This helps keep construction and demolition metal in productive use.",
      },
      {
        title: "Plastics & Rubber",
        text: "",
      },
      {
        title: "Other Materials",
        text: "We also consider other scrap and recoverable materials on request. Each material is assessed against our approval and handling requirements before acceptance. Please contact us to discuss your material.",
      },
    ],
  },
};

/** Names and descriptions shared with the home "Materials We Buy" cards come from lib/home.ts, so they never drift apart. */
export const SCRAP_TRADING = {
  materials: {
    ...RAW.materials,
    items: RAW.materials.items.map((it) => (SHARED.has(it.title) ? { ...it, text: MATERIAL_DESCRIPTIONS[it.title] } : it)),
  },
};
