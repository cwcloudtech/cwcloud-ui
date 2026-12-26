import type counterpart from "counterpart";

export type Mode = "light" | "dark";

/** A payload of the API whose shape is not described in the console. */
export type ApiObject = Record<string, any>;

export type Translator = typeof counterpart;

export interface EnabledFeatures {
  billable?: boolean;
  auto_pay?: boolean;
  without_vat?: boolean;
  disable_emails?: boolean;
  daasapi?: boolean;
  k8sapi?: boolean;
  faasapi?: boolean;
  cwaiapi?: boolean;
  emailapi?: boolean;
  iotapi?: boolean;
  monitorapi?: boolean;
  storageapi?: boolean;
  [feature: string]: boolean | undefined;
}

export interface User {
  id: number;
  email: string;
  is_admin?: boolean;
  confirmed?: boolean;
  created_at?: string;
  address?: string;
  company_name?: string;
  contact_info?: string;
  registration_number?: string;
  st_payment_method_id?: string | null;
  enabled_features: EnabledFeatures;
  [field: string]: any;
}

export interface Region {
  name: string;
  zones: string[];
}

export interface Provider {
  name: string;
  regions: Region[];
  bucket_available_regions: string[];
  bucket_types: string[];
  registry_available_regions: string[];
  registry_types: string[];
  [field: string]: any;
}

export interface GlobalContextValue {
  user: User | null;
  UserAuthMethods: ApiObject[];
  setUser: (user: any) => void;
  setUserAuthMethods: (methods: any) => void;
  /** Loaded, with the provider, before any page of the dashboard is rendered. */
  region: Region;
  setRegion: (region: Region) => void;
  allowCookies: () => void;
  providers: Provider[];
  dnsProviders: string[];
  selectedProvider: Provider;
  selectedDnsProvider: string;
  setSelectedProvider: (provider: Provider) => void;
  setSelectedDnsProvider: (provider: string) => void;
  counterpart: Translator;
  language: string | null;
  mode: Mode;
  setLanguage: (language: string) => void;
  setMode: (mode: Mode) => void;
  isGlobal: boolean;
  setIsGlobal: (isGlobal: boolean) => void;
}
