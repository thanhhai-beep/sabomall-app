import { Modal, ModalProps } from "antd"
import { RcFile } from "antd/es/upload"

interface PreviewVideoProps extends ModalProps {
  selectedFile: RcFile | any
}

function PreviewVideo({ selectedFile, ...props }: PreviewVideoProps) {
  return (
    <>
      <Modal {...props} footer={null} title={selectedFile?.name} centered destroyOnClose>
        <div className="w-full">
          <video id="video-preview" className="w-full h-[420px]" muted autoPlay loop controls>
            <source src={selectedFile?.presignedUrl} type="video/mp4" />
          </video>
        </div>
      </Modal>
    </>
  )
}

export default PreviewVideo
