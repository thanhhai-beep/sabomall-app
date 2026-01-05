import { Modal, ModalProps } from "antd"
import { RcFile, UploadFile } from "antd/es/upload"
import { useEffect, useState } from "react"

interface PreviewVideoProps extends ModalProps {
  selectedFile: RcFile | any
}

function PreviewVideo({ selectedFile, ...props }: PreviewVideoProps) {
  const [fileTitle, setFileTitle] = useState<string>()
  const [previewVideo, setPreviewVideo] = useState<string>()

  const getBase64 = (file: RcFile): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile)
    }
    setPreviewVideo(file.url || (file.preview as string))
    setFileTitle(file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1))
  }

  useEffect(() => {
    if (selectedFile && (selectedFile as RcFile)) {
      handlePreview(selectedFile)
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFile])

  return (
    <>
      <Modal {...props} footer={null} title={fileTitle} centered destroyOnClose>
        <div className="w-full">
          <video id="video-preview" className="w-full h-[420px]" muted autoPlay loop controls>
            <source src={(selectedFile as RcFile) ? previewVideo : selectedFile?.url} type="video/mp4" />
          </video>
        </div>
      </Modal>
    </>
  )
}

export default PreviewVideo
