"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
export default function Upload() {
  const [src, set] = useState(""),
    [message, tell] = useState(""),
    [progress, update] = useState(0);
  useEffect(
    () => () => {
      if (src) URL.revokeObjectURL(src);
    },
    [src],
  );
  function send(body?: FormData) {
    const xhr = new XMLHttpRequest();
    xhr.open(body ? "POST" : "DELETE", "/api/photo");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) update(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => tell(xhr.responseText);
    xhr.onerror = () => tell("Network error");
    xhr.send(body);
  }
  return (
    <>
      <h1>Profile photo</h1>
      <p>
        Local preview works offline. Saving requires login and Cloudinary.
        Maximum 512 KiB.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(new FormData(e.currentTarget));
        }}
      >
        <input
          aria-label="Photo"
          type="file"
          required
          accept="image/jpeg,image/png"
          name="photo"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (
              file &&
              file.size <= 524288 &&
              ["image/jpeg", "image/png"].includes(file.type)
            ) {
              set(URL.createObjectURL(file));
              tell("");
            } else {
              set("");
              tell("Select a small PNG or JPEG");
            }
          }}
        />
        <button disabled={!src}>Upload</button>
      </form>
      {src && (
        <Image
          unoptimized
          width={280}
          height={200}
          src={src}
          alt="Local preview"
        />
      )}
      <progress value={progress} max={100} />
      <button
        onClick={() => {
          set("");
          send();
        }}
      >
        Delete profile image
      </button>
      <p role="status">{message}</p>
    </>
  );
}
