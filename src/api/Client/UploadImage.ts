import { apiSabomini } from "@/util/Api/Client"

const uploadImage = async (formData: any) => {
  try {
    return await apiSabomini.post(`/sbm/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
  } catch (error) {
    return null
  }
}

export const UploadApi = {
  uploadImage,
}
