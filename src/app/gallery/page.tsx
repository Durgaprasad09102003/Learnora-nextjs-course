import Image from "next/image";
import Link from "next/link";
export default function Gallery() {
  return (
    <>
      <h1>Alpine light</h1>
      <div className="cards">
        {[1, 2, 3].map((id) => (
          <Link key={id} href={"/gallery/photo/" + id}>
            <Image
              width={960}
              height={600}
              src={"/images/" + id + ".png"}
              sizes="(max-width: 700px) 100vw, 33vw"
              alt={"Mountains " + id}
            />
          </Link>
        ))}
      </div>
    </>
  );
}
