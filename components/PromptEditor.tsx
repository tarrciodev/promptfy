"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
    Bold,
    Italic,
    List,
    ListOrdered,
    Code,
    Heading2,
    Heading3,
    Quote,
    Minus,
    Undo,
    Redo,
    Pilcrow,
} from "lucide-react";
import { useCallback, useEffect } from "react";

type PromptEditorProps = {
    content: string;
    onChange: (html: string) => void;
    editable?: boolean;
    placeholder?: string;
};

function ToolbarButton({
    onClick,
    isActive,
    children,
    title,
}: {
    onClick: () => void;
    isActive?: boolean;
    children: React.ReactNode;
    title: string;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={`h-7 w-7 flex items-center justify-center rounded-lg text-xs transition-all duration-150 ${
                isActive
                    ? "bg-cyan-500/20 text-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.15)]"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.06]"
            }`}
        >
            {children}
        </button>
    );
}

export default function PromptEditor({
    content,
    onChange,
    editable = true,
    placeholder = "Escreva seu prompt aqui...",
}: PromptEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3] },
                codeBlock: {
                    HTMLAttributes: {
                        class: "prompt-code-block",
                    },
                },
                bulletList: {
                    HTMLAttributes: {
                        class: "prompt-bullet-list",
                    },
                },
                orderedList: {
                    HTMLAttributes: {
                        class: "prompt-ordered-list",
                    },
                },
                blockquote: {
                    HTMLAttributes: {
                        class: "prompt-blockquote",
                    },
                },
            }),
            Placeholder.configure({
                placeholder,
                emptyEditorClass: "is-editor-empty",
            }),
        ],
        content,
        editable,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "prompt-editor-content",
            },
        },
        immediatelyRender: false,
    });

    // Update content when prop changes (for edit mode)
    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content, { emitUpdate: false });
        }
    }, [content, editor]);

    // Update editable state
    useEffect(() => {
        if (editor) {
            editor.setEditable(editable);
        }
    }, [editable, editor]);

    const setLink = useCallback(() => {
        if (!editor) return;
    }, [editor]);

    if (!editor) return null;

    return (
        <div className="prompt-editor-wrapper rounded-2xl border border-white/[0.06] bg-[#050b15] overflow-hidden transition-all duration-300 focus-within:border-cyan-500/30 focus-within:shadow-[0_0_0_3px_rgba(6,182,212,0.06)]">
            {/* Toolbar */}
            {editable && (
                <div className="flex items-center gap-0.5 px-3 py-2 border-b border-white/[0.04] bg-white/[0.02] flex-wrap">
                    <ToolbarButton
                        onClick={() => editor.chain().focus().setParagraph().run()}
                        isActive={editor.isActive("paragraph")}
                        title="Parágrafo"
                    >
                        <Pilcrow className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleHeading({ level: 2 }).run()
                        }
                        isActive={editor.isActive("heading", { level: 2 })}
                        title="Título"
                    >
                        <Heading2 className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleHeading({ level: 3 }).run()
                        }
                        isActive={editor.isActive("heading", { level: 3 })}
                        title="Subtítulo"
                    >
                        <Heading3 className="h-3.5 w-3.5" />
                    </ToolbarButton>

                    <div className="w-[1px] h-4 bg-white/[0.06] mx-1" />

                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        isActive={editor.isActive("bold")}
                        title="Negrito"
                    >
                        <Bold className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        isActive={editor.isActive("italic")}
                        title="Itálico"
                    >
                        <Italic className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().toggleCode().run()}
                        isActive={editor.isActive("code")}
                        title="Código inline"
                    >
                        <Code className="h-3.5 w-3.5" />
                    </ToolbarButton>

                    <div className="w-[1px] h-4 bg-white/[0.06] mx-1" />

                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleBulletList().run()
                        }
                        isActive={editor.isActive("bulletList")}
                        title="Lista"
                    >
                        <List className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleOrderedList().run()
                        }
                        isActive={editor.isActive("orderedList")}
                        title="Lista numerada"
                    >
                        <ListOrdered className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleBlockquote().run()
                        }
                        isActive={editor.isActive("blockquote")}
                        title="Citação"
                    >
                        <Quote className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().toggleCodeBlock().run()
                        }
                        isActive={editor.isActive("codeBlock")}
                        title="Bloco de código"
                    >
                        <Code className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() =>
                            editor.chain().focus().setHorizontalRule().run()
                        }
                        title="Linha divisória"
                    >
                        <Minus className="h-3.5 w-3.5" />
                    </ToolbarButton>

                    <div className="flex-1" />

                    <ToolbarButton
                        onClick={() => editor.chain().focus().undo().run()}
                        title="Desfazer"
                    >
                        <Undo className="h-3.5 w-3.5" />
                    </ToolbarButton>
                    <ToolbarButton
                        onClick={() => editor.chain().focus().redo().run()}
                        title="Refazer"
                    >
                        <Redo className="h-3.5 w-3.5" />
                    </ToolbarButton>
                </div>
            )}

            {/* Editor Content */}
            <EditorContent editor={editor} />
        </div>
    );
}
