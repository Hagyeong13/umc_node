export interface CreateStoreRequest {
  name: string;
  ceoNumber: number;
  category: string;
}

export interface StoreRow {
  store_id: number;
  region_id: number;
  name: string;
  ceo_number: number;
  category: string;
  created_at: string;
  updated_at: string;
}

export const bodyToStore = (body: CreateStoreRequest) => {
  return {
    name: body.name,
    ceoNumber: body.ceoNumber,
    category: body.category,
  };
};

export const responseFromStore = (store: StoreRow) => {
  return {
    storeId: store.store_id,
    regionId: store.region_id,
    name: store.name,
    ceoNumber: store.ceo_number,
    category: store.category,
    createdAt: store.created_at,
    updatedAt: store.updated_at,
  };
};