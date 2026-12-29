"use client";

import { useEffect, useState } from "react";

type Artwork = {
  id: string;
  name: string;
  description: string;
  image: string;
  liked: boolean;
};

export default function Home() {
  const [page, setPage] = useState("intro");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [selected, setSelected] = useState<Artwork | null>(null);

  // Load saved artworks
  useEffect(() => {
    const saved = localStorage.getItem("petals-artworks");
    if (saved) setArtworks(JSON.parse(saved));
  }, []);

  // Save artworks
  useEffect(() => {
    localStorage.setItem("petals-artworks", JSON.stringify(artworks));
  }, [artworks]);

  // Upload artwork
  function uploadArt(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) return;

      const reader = new FileReader();

      reader.onload = () => {
        const newArt: Artwork = {
          id: crypto.randomUUID(),
          name: file.name.replace(/\.[^/.]+$/, ""),
          description: "A little piece of creativity.",
          image: reader.result as string,
          liked: false,
        };

        setArtworks((prev) => [...prev, newArt]);
      };

      reader.readAsDataURL(file);
    });

    e.target.value = "";
  }

  // Like artwork
  function toggleLike(id: string) {
    setArtworks((prev) =>
      prev.map((art) =>
        art.id === id ? { ...art, liked: !art.liked } : art
      )
    );

    if (selected?.id === id) {
      setSelected({ ...selected, liked: !selected.liked });
    }
  }

  const background = "#080808";
  const blue = "#55a6d0";

  return (
    <main style={{
      minHeight: "100vh",
      backgroundColor: background,
      backgroundImage: "radial-gradient(#292929 1px, transparent 1px)",
      backgroundSize: "22px 22px",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "35px 20px",
      textAlign: "center",
    }}>

      {/* PAGE 1: INTRODUCTION */}

      {page === "intro" && (
        <section style={{
          maxWidth: "650px",
          margin: "auto",
          paddingTop: "50px",
        }}>

          <h1 style={{
            fontSize: "clamp(35px, 7vw, 65px)",
            fontWeight: 400,
            marginBottom: "100px",
          }}>
            Welcome!
          </h1>

          <h2 style={{
            fontSize: "clamp(25px, 5vw, 42px)",
            fontWeight: 400,
            color: blue,
            marginBottom: "55px",
          }}>
            Petals and Paint
          </h2>

          <p style={{ fontSize: "23px", marginBottom: "75px" }}>
            My name is Asmi Yadav
          </p>

          <p style={{
            fontSize: "18px",
            letterSpacing: "2px",
            marginBottom: "25px",
          }}>
            A LITTLE WORLD OF ART & CREATIVITY
          </p>

          <button onClick={() => setPage("gallery")}
            style={buttonStyle}>
            Enter my world →
          </button>

        </section>
      )}

      {/* PAGE 2: MAIN GALLERY */}

      {page === "gallery" && (
        <section style={{
          maxWidth: "950px",
          margin: "auto",
        }}>

          <h1 style={{
            fontSize: "clamp(32px, 6vw, 48px)",
            fontWeight: 400,
            marginBottom: "40px",
          }}>
            My little art corner
          </h1>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15px",
            marginBottom: "45px",
            flexWrap: "wrap",
          }}>
            <div style={{
              width: "65px",
              height: "65px",
              borderRadius: "50%",
              border: `3px solid ${blue}`,
              display: "grid",
              placeItems: "center",
              fontSize: "30px",
            }}>
              🎨
            </div>

            <h2 style={{ fontWeight: 400 }}>
              Asmi's Art Gallery
            </h2>
          </div>

          <label style={{
            ...buttonStyle,
            display: "inline-block",
            cursor: "pointer",
            marginBottom: "15px",
          }}>
            + Upload new artwork

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={uploadArt}
              style={{ display: "none" }}
            />
          </label>

          <p style={{
            color: "#888",
            fontSize: "12px",
            marginBottom: "45px",
          }}>
            Your uploaded artworks are saved on this device.
          </p>

          <h3 style={{
            fontWeight: 400,
            marginBottom: "30px",
            fontSize: "23px",
          }}>
            Here are my art works
          </h3>

          {artworks.length === 0 ? (
            <p style={{ color: "#aaa", padding: "50px 0" }}>
              Your gallery is waiting for its first masterpiece!
            </p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
              gap: "25px",
            }}>

              {artworks.map((art) => (
                <div key={art.id}
                  onClick={() => {
                    setSelected(art);
                    setPage("detail");
                  }}
                  style={{ cursor: "pointer" }}>

                  <img
                    src={art.image}
                    alt={art.name}
                    style={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      objectFit: "cover",
                      borderRadius: "8px",
                      border: `2px solid ${blue}`,
                    }}
                  />

                  <p style={{ marginTop: "12px" }}>
                    {art.name}
                  </p>

                  <span style={{ color: blue }}>
                    {art.liked ? "♥" : "♡"}
                  </span>

                </div>
              ))}

            </div>
          )}

          <p style={{
            marginTop: "65px",
            fontSize: "20px",
            color: blue,
          }}>
            More creativity coming soon...
          </p>

          <button onClick={() => setPage("intro")}
            style={secondaryButton}>
            ← Back
          </button>

        </section>
      )}

      {/* PAGE 3: INDIVIDUAL ARTWORK */}

      {page === "detail" && selected && (
        <section style={{
          maxWidth: "750px",
          margin: "auto",
        }}>

          <h1 style={{
            fontSize: "35px",
            fontWeight: 400,
            marginBottom: "45px",
          }}>
            A little masterpiece
          </h1>

          <img
            src={selected.image}
            alt={selected.name}
            style={{
              width: "min(100%, 450px)",
              maxHeight: "65vh",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />

          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "25px",
            marginTop: "30px",
          }}>

            <h2 style={{
              fontWeight: 400,
              color: blue,
            }}>
              {selected.name}
            </h2>

            <button
              onClick={() => toggleLike(selected.id)}
              style={{
                background: "none",
                border: "none",
                color: blue,
                fontSize: "40px",
                cursor: "pointer",
              }}>
              {selected.liked ? "♥" : "♡"}
            </button>

          </div>

          <p style={{
            color: "#ccc",
            fontSize: "17px",
            marginTop: "20px",
          }}>
            {selected.description}
          </p>

          <button onClick={() => setPage("gallery")}
            style={buttonStyle}>
            ← Back to gallery
          </button>

        </section>
      )}

    </main>
  );
}

const buttonStyle: React.CSSProperties = {
  background: "#55a6d0",
  color: "#080808",
  border: "none",
  borderRadius: "8px",
  padding: "14px 25px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "20px",
};

const secondaryButton: React.CSSProperties = {
  background: "transparent",
  color: "#55a6d0",
  border: "1px solid #55a6d0",
  borderRadius: "8px",
  padding: "12px 25px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "45px",
};