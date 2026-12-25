import Image from "next/image";
// JSX describes the output returned to the parent.
export default function Example03() {
  return (
    <Image
      src="/images/3.png"
      alt="Sunset"
      sizes="50vw"
      width={480}
      height={300}
    />
  );
}
