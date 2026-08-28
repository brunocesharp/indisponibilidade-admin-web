export interface FormListData {
  id: number;
  numeroField: number;
  inputField: string;
  selectField: string;
  multiselectField: string[];
  radioField: string;
  dataField: Date;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface RadioOption {
  label: string;
  value: string;
}

export interface FormListFilters {
  numeroField?: number;
  inputField?: string;
  selectField?: string;
  multiselectField?: string[];
  radioField?: string;
  dataField?: Date;
}
