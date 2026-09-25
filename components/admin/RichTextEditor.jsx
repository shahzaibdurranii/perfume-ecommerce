"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  Image as ImageIcon,
  FolderOpen,
  Minus,
  Undo,
  Redo,
  Code,
  Loader2,
  Upload,
} from "lucide-react";
import { uploadMediaAction } from "@/app/actions/media.actions";
import AlertModal from "@/components/admin/AlertModal";
import PromptModal from "@/components/admin/PromptModal";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

/**
 * RichTextEditor — Comprehensive WYSIWYG editor for admin product descriptions and blog content.
 * Supports bold, font sizes/headings, lists, quotes, alignment, links, image uploads to Supabase, and HTML source mode.
 */
export default function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Write detailed description here...",
  label = "Detailed Content",
  minHeight = "240px",
  bucket = "product-images",
}) {
  const editorRef = useRef(null);
  const imageInputRef = useRef(null);
  const [isSourceMode, setIsSourceMode] = useState(false);
  const [sourceCode, setSourceCode] = useState(value || "");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");
  const [imagePromptModalOpen, setImagePromptModalOpen] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });
  const savedSelectionRef = useRef(null);

  function handleInsertFromMedia(item) {
    if (!item?.url) return;
    restoreSelection();
    executeCommand("insertImage", item.url);
  }

  // Initialize and sync editor content when value changes externally
  useEffect(() => {
    if (editorRef.current && !isSourceMode) {
      if (editorRef.current.innerHTML !== (value || "")) {
        editorRef.current.innerHTML = value || "";
      }
    }
    setSourceCode(value || "");
  }, [value, isSourceMode]);

  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelectionRef.current = sel.getRangeAt(0).cloneRange();
    }
  }

  function restoreSelection() {
    if (savedSelectionRef.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedSelectionRef.current);
    }
  }

  function executeCommand(command, arg = null) {
    if (isSourceMode) return;
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    handleInput();
  }

  function handleInput() {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      setSourceCode(html);
      onChange?.(html);
    }
  }

  function handleSourceChange(e) {
    const newCode = e.target.value;
    setSourceCode(newCode);
    onChange?.(newCode);
  }

  function toggleSourceMode() {
    if (isSourceMode) {
      // Switching from source to visual
      setIsSourceMode(false);
      setTimeout(() => {
        if (editorRef.current) {
          editorRef.current.innerHTML = sourceCode;
        }
      }, 0);
    } else {
      // Switching from visual to source
      const currentHtml = editorRef.current?.innerHTML || "";
      setSourceCode(currentHtml);
      setIsSourceMode(true);
    }
  }

  // Formatting blocks (P, H1, H2, H3, Blockquote)
  function applyBlock(tag) {
    executeCommand("formatBlock", `<${tag}>`);
  }

  // Open Link Dialog
  function openLinkDialog() {
    saveSelection();
    const sel = window.getSelection();
    const selectedText = sel ? sel.toString() : "";
    setLinkText(selectedText);
    setLinkUrl("");
    setLinkModalOpen(true);
  }

  function handleInsertLink() {
    setLinkModalOpen(false);
    restoreSelection();
    if (!linkUrl.trim()) return;

    const finalUrl = linkUrl.startsWith("http://") || linkUrl.startsWith("https://") || linkUrl.startsWith("/")
      ? linkUrl.trim()
      : `https://${linkUrl.trim()}`;

    if (linkText.trim() && savedSelectionRef.current?.collapsed) {
      const anchorHtml = `<a href="${finalUrl}" target="_blank" rel="noopener noreferrer" class="text-[var(--color-gold)] underline hover:text-[var(--color-espresso)]">${linkText.trim()}</a>`;
      executeCommand("insertHTML", anchorHtml);
    } else {
      executeCommand("createLink", finalUrl);
    }
  }

  // Direct Supabase Image File Upload
  async function handleImageFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);

      const res = await uploadMediaAction(formData);
      if (res.success && res.url) {
        editorRef.current?.focus();
        restoreSelection();
        const imgHtml = `<img src="${res.url}" alt="${file.name.replace(/\.[^/.]+$/, "")}" class="max-w-full h-auto rounded-lg my-4 border border-gray-200 shadow-xs" />`;
        executeCommand("insertHTML", imgHtml);
      } else {
        setAlertState({
          isOpen: true,
          title: "Image Upload Failed",
          message: res.error || "Failed to upload image.",
          type: "error",
        });
      }
    } catch {
      setAlertState({
        isOpen: true,
        title: "Storage Error",
        message: "Error uploading image to storage.",
        type: "error",
      });
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  }

  function handlePromptImageUrl() {
    saveSelection();
    setImagePromptModalOpen(true);
  }

  function handleInsertImageUrl(url) {
    if (url && url.trim()) {
      restoreSelection();
      editorRef.current?.focus();
      const imgHtml = `<img src="${url.trim()}" alt="Image" class="max-w-full h-auto rounded-lg my-4 border border-gray-200 shadow-xs" />`;
      executeCommand("insertHTML", imgHtml);
    }
  }

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-medium text-gray-700">{label}</label>
          <button
            type="button"
            onClick={toggleSourceMode}
            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-xs border transition-colors cursor-pointer ${
              isSourceMode
                ? "bg-[var(--color-charcoal)] text-white border-[var(--color-charcoal)]"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
            }`}
            title="Toggle HTML Source Code View"
          >
            <Code size={12} />
            <span>{isSourceMode ? "Visual Editor" : "HTML Source"}</span>
          </button>
        </div>
      )}

      {/* Editor Container */}
      <div className="border border-gray-300 rounded-sm bg-white overflow-hidden shadow-2xs focus-within:border-[var(--color-gold)] transition-colors">
        {/* Toolbar */}
        {!isSourceMode && (
          <div className="bg-gray-50 border-b border-gray-200 p-1.5 flex flex-wrap items-center gap-1 text-gray-700 select-none">
            {/* Block / Headings */}
            <select
              onChange={(e) => {
                applyBlock(e.target.value);
                e.target.value = "p";
              }}
              defaultValue="p"
              className="text-xs bg-white border border-gray-300 rounded-xs px-2 py-1 focus:outline-none cursor-pointer"
              title="Font Style & Heading Size"
            >
              <option value="p">Paragraph</option>
              <option value="h1">Heading 1 (Large)</option>
              <option value="h2">Heading 2 (Medium)</option>
              <option value="h3">Heading 3 (Small)</option>
              <option value="blockquote">Blockquote</option>
            </select>

            <div className="h-4 w-px bg-gray-300 mx-1" />

            {/* Inline Styles */}
            <button
              type="button"
              onClick={() => executeCommand("bold")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Bold (Ctrl+B)"
            >
              <Bold size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("italic")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Italic (Ctrl+I)"
            >
              <Italic size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("underline")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Underline (Ctrl+U)"
            >
              <Underline size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("strikeThrough")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Strikethrough"
            >
              <Strikethrough size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 mx-1" />

            {/* Lists */}
            <button
              type="button"
              onClick={() => executeCommand("insertUnorderedList")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Bullet Points"
            >
              <List size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("insertOrderedList")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Numbered List"
            >
              <ListOrdered size={14} />
            </button>
            <button
              type="button"
              onClick={() => applyBlock("blockquote")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Quote Block"
            >
              <Quote size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 mx-1" />

            {/* Alignment */}
            <button
              type="button"
              onClick={() => executeCommand("justifyLeft")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Align Left"
            >
              <AlignLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("justifyCenter")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Align Center"
            >
              <AlignCenter size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("justifyRight")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Align Right"
            >
              <AlignRight size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 mx-1" />

            {/* Links & Images */}
            <button
              type="button"
              onClick={openLinkDialog}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Insert Link"
            >
              <LinkIcon size={14} />
            </button>

            {/* Select from Media Library */}
            <button
              type="button"
              onClick={() => {
                saveSelection();
                setMediaModalOpen(true);
              }}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-[var(--color-gold)] cursor-pointer"
              title="Select from Media Library"
            >
              <FolderOpen size={14} />
            </button>

            {/* Image upload from PC */}
            <button
              type="button"
              onClick={() => {
                saveSelection();
                imageInputRef.current?.click();
              }}
              disabled={uploadingImage}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer flex items-center gap-1 disabled:opacity-50"
              title="Upload Image from Device"
            >
              {uploadingImage ? (
                <Loader2 size={14} className="animate-spin text-[var(--color-gold)]" />
              ) : (
                <Upload size={14} />
              )}
            </button>

            {/* Image by URL */}
            <button
              type="button"
              onClick={handlePromptImageUrl}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Insert Image by URL"
            >
              <ImageIcon size={14} />
            </button>

            <button
              type="button"
              onClick={() => executeCommand("insertHorizontalRule")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Horizontal Divider"
            >
              <Minus size={14} />
            </button>

            <div className="h-4 w-px bg-gray-300 mx-1" />

            {/* Undo / Redo */}
            <button
              type="button"
              onClick={() => executeCommand("undo")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Undo (Ctrl+Z)"
            >
              <Undo size={14} />
            </button>
            <button
              type="button"
              onClick={() => executeCommand("redo")}
              className="p-1.5 hover:bg-gray-200 rounded-xs text-gray-700 cursor-pointer"
              title="Redo (Ctrl+Y)"
            >
              <Redo size={14} />
            </button>
          </div>
        )}

        {/* Hidden File Input for Image Upload */}
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageFileChange}
          className="hidden"
        />

        {/* Editable Area */}
        {isSourceMode ? (
          <textarea
            value={sourceCode}
            onChange={handleSourceChange}
            placeholder="<div>Write or edit raw HTML tags here...</div>"
            className="w-full p-4 text-xs font-mono text-gray-800 bg-gray-50 focus:outline-none border-0 leading-relaxed resize-y"
            style={{ minHeight }}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onBlur={handleInput}
            data-placeholder={placeholder}
            className="rich-text-editor-content p-4 text-xs text-gray-800 focus:outline-none leading-relaxed overflow-y-auto"
            style={{ minHeight }}
          />
        )}
      </div>

      {/* Insert Link Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-5 w-full max-w-sm space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-sm font-semibold text-gray-900">Insert Hyperlink</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">
                  Destination URL *
                </label>
                <input
                  type="text"
                  required
                  placeholder="https://example.com or /products"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-xs rounded-xs focus:border-[var(--color-gold)] focus:outline-none"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">
                  Link Text (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Text to display"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-xs rounded-xs focus:border-[var(--color-gold)] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleInsertLink}
                className="px-4 py-1.5 text-xs bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white rounded-xs font-medium"
              >
                Insert Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insert Image via URL Modal */}
      <PromptModal
        isOpen={imagePromptModalOpen}
        onClose={() => setImagePromptModalOpen(false)}
        onSubmit={handleInsertImageUrl}
        title="Insert Image by URL"
        label="Image Web Address (URL)"
        placeholder="https://example.com/image.jpg"
        confirmText="Insert Image"
        iconType="image"
      />

      {/* Alert / Error Modal */}
      <AlertModal
        isOpen={alertState.isOpen}
        onClose={() => setAlertState((prev) => ({ ...prev, isOpen: false }))}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
      />

      {/* Media Library Modal */}
      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={handleInsertFromMedia}
        multiple={false}
        initialBucket={bucket}
        title="Select Image to Insert"
      />
    </div>
  );
}
