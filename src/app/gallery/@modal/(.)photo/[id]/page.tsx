import Photo from "@/app/gallery/photo/[id]/page";
import Modal from "@/components/Modal";
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Modal>
      <Photo params={params} />
    </Modal>
  );
}
