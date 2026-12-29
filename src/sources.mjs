// Where the health and safety information on the site comes from.
export const sources = {
  mayo: ['Mayo Clinic: Colon cleansing, is it helpful or harmful?', 'https://www.mayoclinic.org/diseases-conditions/constipation/expert-answers/colon-cleansing/faq-20058435'],
  cleveland: ['Cleveland Clinic: Is colon cleansing safe?', 'https://health.clevelandclinic.org/colon-cleansing-is-it-safe'],
  nccih: ['National Institutes of Health (NCCIH): "Detoxes" and "cleanses", what you need to know', 'https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know'],
  cnhc: ['Complementary and Natural Healthcare Council (UK): Colon hydrotherapy contraindications (PDF)', 'https://www.cnhc.org.uk/uploads/asset/file/372/Colon-Hydrotherapy-contraindications.pdf'],
  perforation: ['MedlinePlus: Gastrointestinal perforation', 'https://medlineplus.gov/ency/article/000235.htm'],
  cdc: ['CDC: Colorectal cancer screening', 'https://www.cdc.gov/cancer/colorectal/basic_info/screening/questions.htm'],
  footDetox: ['Cleveland Clinic: Foot detox', 'https://health.clevelandclinic.org/foot-detox'],
  footStudy: ['Journal of Environmental and Public Health, 2012: Objective assessment of an ionic footbath', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3228292'],
  asyra: ['FDA: 510(k) record K023355, Asyra', 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K023355'],
  allergy: ['Kelso, 2018: Unproven diagnostic tests for adverse reactions to foods', 'https://pubmed.ncbi.nlm.nih.gov/29524991/'],
  homeopathy: ['FDA: Homeopathic products', 'https://www.fda.gov/drugs/information-drug-class/homeopathic-products'],
};

export const sourceList = (...keys) =>
  `<section class="sources" aria-labelledby="sources"><div class="wrap narrow"><h2 id="sources">Sources</h2><ul>${keys
    .map((key) => `<li><a href="${sources[key][1]}">${sources[key][0]}</a></li>`)
    .join('')}</ul></div></section>`;
