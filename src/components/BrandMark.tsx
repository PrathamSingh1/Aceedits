import Image from "next/image";

export default function BrandMark({ avatar = false }: { avatar?: boolean }) {
  if (avatar) {
    return <Image className="rounded-full" src="/Ace-Avatar.png" alt="" width={20} height={20} />;
  }

  return <Image className="brand-mark" src="/Ace-Small-Black.svg" alt="" width={24} height={24} unoptimized />;
}
