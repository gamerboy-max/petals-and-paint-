"use client";

import { useEffect, useState } from "react";

type Artwork = {
  id: string;
  name: string;
  description: string;
  image: string;
  liked: boolean;
};
type Comment = {
  id: string;
  artworkId: string;
  name: string;
  text: string;
};
export default function Home() {
  const [page, setPage] = useState("intro");
  const [artworks, setArtworks] = useState<Artwork[]>([
 { id: "1", name: "Blossom Daydream", description: "A dreamy anime-inspired girl surrounded by soft pink blossoms, delicate petals and a peaceful garden atmosphere.", image: "/artworks/art-1.png", liked: false },
{ id: "2", name: "Petals in Pastel", description: "A soft abstract composition of flowing forms, pastel colours and delicate flowers.", image: "/artworks/art-2.png", liked: false },
{ id: "3", name: "Golden Hour in the Valley", description: "A peaceful mountain landscape glowing with warm sunset shades, surrounded by flowers and greenery.", image: "/artworks/art-3.png", liked: false },
{ id: "4", name: "Madhubani – The Living Garden", description: "A traditional Madhubani-inspired artwork filled with intricate patterns, vibrant colours and folk motifs.", image: "/artworks/art-4.png", liked: false },
 { id: "5", name: "Doodle Art – Little Moments", description: "A cheerful collection of little joys — books, coffee, flowers, music and a sleepy cat. A reminder that happiness lives in the little things.", image: "/artworks/art-5.png", liked: false },
  { id: "6", name: "Watercolor Landscape – Alpine Meadow", description: "A peaceful alpine scene with snow-capped mountains, evergreen trees, a flowing stream and a meadow filled with colorful flowers. A celebration of nature and mountain freedom.", image: "/artworks/art-6.png", liked: false },

  
  
  

 { id: "7", name: "The Royal Garden – A Miniature Paradise", description: "An Indian miniature-inspired garden with ornate architecture, colourful flowers and intricate details.", image: "/artworks/art-7.png", liked: false },
{ id: "8", name: "Botanical Study – Hibiscus in Pencil", description: "A delicate pencil-shaded botanical study of flowers and leaves, highlighting fine lines and natural textures.", image: "/artworks/art-8.png", liked: false },
]);
  const [selected, setSelected] = useState<Artwork | null>(null);
const [comments, setComments] = useState<Comment[]>([]);
const [commentsLoaded, setCommentsLoaded] = useState(false);
const [commentName, setCommentName] = useState("");
const [commentText, setCommentText] = useState("");
function addComment() {
  if (!selected || !commentName.trim() || !commentText.trim()) return;

  setComments((previous) => [
    ...previous,
    {
      id: crypto.randomUUID(),
      artworkId: selected.id,
      name: commentName.trim(),
      text: commentText.trim(),
    },
  ]);

  setCommentText("");
}
// Load saved comments
useEffect(() => {
  try {
    const saved = localStorage.getItem("petals-comments");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setComments(parsed);
      }
    }
  } catch (error) {
    console.error("Could not load comments:", error);
  }

  setCommentsLoaded(true);
}, []);

// Save comments whenever they change
useEffect(() => {
  if (!commentsLoaded) return;

  try {
    localStorage.setItem("petals-comments", JSON.stringify(comments));
  } catch (error) {
    console.error("Could not save comments:", error);
  }
}, [comments, commentsLoaded]);
  // Load saved artworks without losing the default gallery
useEffect(() => {
  const saved = localStorage.getItem("petals-artworks");

  if (saved) {
    try {
      const parsed: Artwork[] = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setArtworks((current) => {
          const existingIds = new Set(current.map((art) => art.id));

          const validSaved = parsed.filter(
            (art) =>
              art &&
              typeof art.id === "string" &&
              typeof art.image === "string" &&
              !existingIds.has(art.id)
          );

          return [...current, ...validSaved];
        });
      }
    } catch {
      console.error("Could not load saved artworks.");
    }
  }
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
            Petals & Paint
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
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "28px",
              padding: "12px",
            }}>

              {artworks.map((art) => (
                <div key={art.id}
                  onClick={() => {
                    setSelected(art);
                    setPage("detail");
                  }}
                  style={{
    cursor: "pointer",
    background: "#fffafd",
    borderRadius: "25px",
    padding: "12px",
    border: "2px solid #f6c9e5",
    boxShadow: "0 7px 18px rgba(190, 130, 170, 0.16)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  }}>

                  <img
                    src={art.image}
                    alt={art.name}
                   style={{
  width: "100%",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  borderRadius: "19px",
  border: "2px solid #f3c5df",
  boxShadow: "0 4px 10px rgba(190, 130, 170, 0.13)",
}} 
                  />

                 <p style={{
  marginTop: "14px",
  fontSize: "16px",
  fontWeight: 600,
  color: "#76536d",
  lineHeight: 1.4,
}}>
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
<div style={{
  marginTop: "30px",
  padding: "22px",
  borderRadius: "20px",
  background: "#fff0f6",
  color: "#594052"
}}>
  <h3>🌸 Leave a little love!</h3>

  <input
    value={commentName}
    onChange={(e) => setCommentName(e.target.value)}
    placeholder="Your name"
    style={{ display: "block", width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "12px", border: "1px solid #e8b8cf" }}
  />

  <textarea
    value={commentText}
    onChange={(e) => setCommentText(e.target.value)}
    placeholder="Write a lovely comment..."
    style={{ display: "block", width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid #e8b8cf", minHeight: "80px" }}
  />

  <button onClick={addComment} style={{ ...buttonStyle, background: "#f4a6c1", marginTop: "12px" }}>
    Post comment ♡
  </button>

  {comments.filter((comment) => comment.artworkId === selected.id).map((comment) => (
    <div key={comment.id} style={{ marginTop: "14px", padding: "12px", background: "white", borderRadius: "12px" }}>
      <strong>{comment.name}</strong>
      <p>{comment.text}</p>
    </div>
  ))}
</div>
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