export interface AddressData {
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
}

export abstract class AddressProvider {
  abstract getAddress(cep: string): Promise<AddressData | null>;
}
