import { apiSabominiClient } from "@util/Api/Server"
import { IUploadImage } from "@/type/UploadImage"

const getImageUpload = (id: string) => apiSabominiClient.get<IUploadImage>("/sbm/upload/" + id)

export const UploadImageApi = {
  getImageUpload,
}
