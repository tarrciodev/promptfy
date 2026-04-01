import React from "react";
import { cn } from "@/lib/utils";

type Node = {
    type: string;
    version: number;
    children?: Node[];
    text?: string;
    format?: number;
    detail?: number;
    mode?: string;
    style?: string;
    tag?: string;
    listType?: string;
    fields?: {
        url?: string;
        newTab?: boolean;
    };
    [key: string]: any;
};

type RichTextProps = {
    content: {
        root: {
            children: Node[];
            [key: string]: any;
        };
    };
    className?: string;
};

export const RichText: React.FC<RichTextProps> = ({ content, className }) => {
    if (!content || !content.root || !content.root.children) {
        return null;
    }

    const renderNodes = (nodes: Node[]): React.ReactNode[] => {
        return nodes.map((node, i) => {
            if (node.type === "text") {
                const text = node.text || "";
                let element: React.ReactNode = text;
                
                const format = node.format || 0;
                if (format & 1) element = <strong key="b">{element}</strong>;
                if (format & 2) element = <em key="i">{element}</em>;
                if (format & 8) element = <u key="u" className="underline">{element}</u>;
                if (format & 16) element = <code key="c" className="bg-slate-800 px-1 rounded">{element}</code>;
                
                return <React.Fragment key={i}>{element}</React.Fragment>;
            }

            const children = node.children ? renderNodes(node.children) : null;

            switch (node.type) {
                case "paragraph":
                    return <p key={i} className="mb-4 leading-relaxed">{children}</p>;
                case "heading":
                    const tag = node.tag || "h2";
                    const headingClasses = {
                        h1: "text-4xl font-bold mb-6 mt-8 text-white",
                        h2: "text-3xl font-bold mb-4 mt-6 text-white",
                        h3: "text-2xl font-bold mb-3 mt-5 text-white",
                        h4: "text-xl font-bold mb-2 mt-4 text-white",
                        h5: "text-lg font-bold mb-2 mt-3 text-white",
                        h6: "text-base font-bold mb-2 mt-2 text-white",
                    }[tag] || "text-2xl font-bold mb-4 text-white";
                    
                    return React.createElement(tag, { key: i, className: headingClasses }, children);
                case "list":
                    const ListTag = node.listType === "bullet" ? "ul" : "ol";
                    const listClass = node.listType === "bullet" ? "list-disc ml-6 mb-4" : "list-decimal ml-6 mb-4";
                    return React.createElement(ListTag, { key: i, className: listClass }, children);
                case "listitem":
                    return <li key={i} className="mb-1">{children}</li>;
                case "quote":
                    return (
                        <blockquote key={i} className="border-l-4 border-primary pl-4 italic mb-4 text-slate-400 bg-white/5 py-2">
                            {children}
                        </blockquote>
                    );
                case "horizontalrule":
                    return <hr key={i} className="my-8 border-white/5" />;
                case "autolink":
                case "link":
                    return (
                        <a 
                            key={i} 
                            href={node.fields?.url || "#"} 
                            className="text-primary hover:underline"
                            target={node.fields?.newTab ? "_blank" : undefined}
                            rel={node.fields?.newTab ? "noopener noreferrer" : undefined}
                        >
                            {children}
                        </a>
                    );
                default:
                    return <div key={i}>{children}</div>;
            }
        });
    };

    return (
        <div className={cn("prose prose-invert max-w-none text-slate-300", className)}>
            {renderNodes(content.root.children)}
        </div>
    );
};
