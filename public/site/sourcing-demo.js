const journeys = {
  agriculture: {
    product: "Agriculture · Dried rosemary · Sample lot AGR-024",
    steps: [
      ["Buyer requirement", "The buyer needs dried rosemary with traceable origin and a lot-level quality report.", "Record: repeat-order specification · Buyer procurement"],
      ["Shipment and lot", "The shipment plan links this order to lot AGR-024. The lot is held while the quality report is pending.", "Record: proposed shipment and lot allocation · Export team"],
      ["Processor and quality", "The drying facility links the packed lot to its intake batch. The quality team is waiting for the signed report.", "Record: drying log and quality review · Processor"],
      ["Collection and harvest", "The collection hub’s intake ledger identifies the harvest delivery that went into the drying batch.", "Record: delivery and intake ledger · Collection hub"],
      ["Grower and plot", "The harvest record links back to a grower and the plot where the rosemary was cut. The sourcing team can follow that link without losing the original lot reference.", "Record: sample grower GR-08, plot P-12 and harvest H-032"],
    ],
    shipmentVerified: "The shipment plan links this order to lot AGR-024. The quality team has cleared the lot for the volume review.",
    verified: "The processor has linked the signed quality report to the lot. The quality team confirms it meets the buyer’s requirements.",
    hold: "Hold this lot. The export team can trace the source, and the quality team still needs the signed report.",
    ready: "Quality cleared in this example. The export team can include the lot when it calculates the volume to commit.",
  },
  pharma: {
    product: "Pharmaceuticals · Finished tablets · Sample batch PH-042",
    steps: [
      ["Buyer requirement", "A healthcare distributor needs a finished tablet batch with an authorized release and traceable manufacturing records.", "Record: purchase specification · Distributor procurement"],
      ["Shipment and batch", "The proposed shipment links the order to batch PH-042. The distributor can see that release evidence is pending.", "Record: shipment plan and batch identifier · Distributor"],
      ["Manufacturer and release", "The manufacturer links the batch to its production record and certificate of analysis. A signed release decision is still missing.", "Record: batch and quality dossier · Manufacturing quality team"],
      ["Input receipt", "The manufacturing record connects the batch to an incoming active-ingredient lot and its receiving record.", "Record: sample input lot IN-116 · Materials team"],
      ["Approved source", "The receiving record identifies the ingredient supplier and the declared production site. The supplier qualification file documents the source used for this batch.", "Record: sample supplier S-07 and manufacturing site M-03"],
    ],
    shipmentVerified: "The proposed shipment links the order to batch PH-042. The release is on file for the distributor’s next purchasing check.",
    verified: "The manufacturer has linked the signed batch release to the quality dossier. The sourcing team can see who approved it and which batch it covers.",
    hold: "Hold this batch. The sourcing team can trace the source, and the manufacturer’s authorized release is still pending.",
    ready: "Release evidence is on file in this example. The distributor can move the shipment to the next purchasing check.",
  },
};

const demo = document.querySelector("#sourcing-demo");
const steps = document.querySelector("#sourcing-steps");
const product = document.querySelector("#sourcing-product");
const detail = document.querySelector("#sourcing-detail");
const decision = document.querySelector("#sourcing-decision");
const result = document.querySelector("#sourcing-result");
const next = document.querySelector("#sourcing-next");
let sector = demo.querySelector("input:checked").value;
let index = 0;

for (let i = 0; i < journeys.agriculture.steps.length; i++) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.addEventListener("click", () => {
    index = i;
    render();
  });
  item.append(button);
  steps.append(item);
}

function render() {
  const journey = journeys[sector];
  const [title, body, record] = journey.steps[index];
  product.textContent = journey.product;
  const heading = document.createElement("h3");
  heading.textContent = title;
  const description = document.createElement("p");
  const verifiedDetail = { 1: journey.shipmentVerified, 2: journey.verified };
  description.textContent = (result.checked && verifiedDetail[index]) || body;
  const reference = document.createElement("p");
  reference.className = "sourcing-reference";
  reference.textContent = record;
  detail.replaceChildren(heading, description, reference);
  decision.textContent = result.checked ? journey.ready : journey.hold;
  decision.dataset.state = result.checked ? "verified" : "hold";

  [...steps.querySelectorAll("button")].forEach((button, i) => {
    button.textContent = journey.steps[i][0];
    if (i === index) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  next.textContent = index === journey.steps.length - 1 ? "Back to buyer requirement ↺" : "Next record →";
}

demo.addEventListener("change", (event) => {
  if (event.target.name === "sourcing-sector") {
    sector = event.target.value;
    index = 0;
    result.checked = false;
  }
  render();
});
next.addEventListener("click", () => {
  index = (index + 1) % journeys[sector].steps.length;
  render();
});
render();
demo.hidden = false;
