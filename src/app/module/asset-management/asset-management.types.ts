export type UsageLogRow = {
  id: string;
  assetName: string;
  periodStart: string;
  periodEnd: string;
  user: string;
  duration: string;
  purpose: string;
};

export type DisposalRequestRow = {
  id: string;
  assetName: string;
  justification: string;
  disposalMethod: string;
  submittedDate: string;
  status: string;
};

export type UsageFormState = {
  assetId: string;
  periodStart: string;
  periodEnd: string;
  user: string;
  duration: string;
  purpose: string;
};

export type DisposalFormState = {
  assetId: string;
  justification: string;
  disposalMethod: string;
};

export type AssetForm = {
  type: string;
  name: string;
  serialNumber: string;
  acquisitionDate: string;
  acquisitionMethod: string;
  value: string;
  location: string;
  custodian: string;
  assetStatus: string;
  description: string;
};

export type AssetRow = {
  id: string;
  name: string;
  type: string;
  serialNumber: string;
  acquisitionDate: string;
  acquisitionMethod: string;
  value: string;
  location: string;
  custodian: string;
  condition: string;
  pearlFunded: boolean;
  assetStatus: 'Active' | 'Inactive';
  status: string;
};
