import axios from 'axios';

const apiRoutes = {
  search: "https://api.molport.com/api/chemical-search/search",
};

const credentials = {
  "API Key": '5f1dd027-74bd-413b-8c7c-2df09e7e61ac',
  "User Name": 'vinayak.lotulkar21@ritgoa.ac.in',
  "Authentication Code": 'vinayak13121'
};

export const getExactSearch = async (smiles) => {
  try {
    const res = await axios.post(apiRoutes.search, {
      ...credentials,
      "Structure": smiles,
      "Search Type": 3,
      "Set Id": 0,
      "Maximum Search Time": 1000,
      "Maximum Result Count": 1000
    });
    return res.data;
  } catch (err) {
    console.error('Exact-api-error', err);
    throw err;
  }
};

export const getSimilarSearch = async (smiles) => {
  try {
    const res = await axios.post(apiRoutes.search, {
      ...credentials,
      "Structure": smiles,
      "Search Type": 4,
      "Set Id": 0,
      "Maximum Search Time": 1000,
      "Maximum Result Count": 1000,
      "Chemical Similarity Index": 0.9
    });
    return res.data;
  } catch (err) {
    console.error('Similar-api-error', err);
    throw err;
  }
};


export const getCompoundNameFromPubChem = async (smiles) => {
  try {
    const response = await axios.get(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/${encodeURIComponent(
        smiles
      )}/property/IUPACName/JSON`
    );
    return response.data?.PropertyTable?.Properties?.[0]?.IUPACName || "N/A";
  } catch (error) {
    console.error("PubChem name fetch error:", error);
    return "N/A";
  }
};

export const getPubChemDataFromSMILES = async (smiles) => {
  try {
    const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/${encodeURIComponent(smiles)}/property/MolecularFormula,MolecularWeight,IUPACName,CanonicalSMILES,IsomericSMILES,Complexity,Charge,HBondDonorCount,HBondAcceptorCount/JSON`;
    const res = await axios.get(url);
    return res.data?.PropertyTable?.Properties?.[0] || null;
  } catch (error) {
    console.error("PubChem API error:", error);
    return null;
  }
};
