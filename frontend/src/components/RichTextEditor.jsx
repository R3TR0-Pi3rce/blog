import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { uploadImage } from "../api/uploadApi";

export default function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({
        inline: false,
        HTMLAttributes: {
          class: "post-image",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = await uploadImage(file);

    editor
      .chain()
      .focus()
      .setImage({ src: imageUrl })
      .run();
  };

  if (!editor) return null;

  return (
    <div>
      {/* Toolbar */}
      <div style={{ marginBottom: "10px", display: "flex", gap: "8px" }}>
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()}>
          Bold
        </button>

        <label
          style={{
            cursor: "pointer",
            background: "var(--primary)",
            color: "white",
            padding: "6px 10px",
            borderRadius: "6px",
            fontSize: "0.85rem",
          }}
        >
          🖼️ Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageUpload}
          />
        </label>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}
