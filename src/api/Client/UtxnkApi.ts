import { OrderView } from "@/type/Order"
import { ICreateNormalOrder, IFormUtxnk, ISupplier } from "@/type/Utxnk"
import { apiClientWithAuth } from "@/util/Api/Client"

const getInfoItemUtxnk = async (data: { items: { itemId: string; skus: any }[] }) => {
  return await apiClientWithAuth.post("/ei-consignment/form", {
    items: data,
  })
}

const getSupplierJoin = async () => {
  return await apiClientWithAuth.get<ISupplier[]>("/categories/supplier_quote")
}

const uploadImageM26 = async (formData: any) => {
  return await apiClientWithAuth.post("/upload-image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
}

const createUtxnkForm = async (data: IFormUtxnk) => {
  return await apiClientWithAuth.post("/ei-consignment", {
    ...data,
  })
}

const createNormalOrder = async (data: ICreateNormalOrder) => {
  return await apiClientWithAuth.post<OrderView>(`/ei-consignment/${data?.code}/normal-order`, {
    ...data,
  })
}

export const UtxnkApi = {
  getInfoItemUtxnk,
  getSupplierJoin,
  uploadImageM26,
  createUtxnkForm,
  createNormalOrder,
}
