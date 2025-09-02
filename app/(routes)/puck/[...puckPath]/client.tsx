"use client";

import { useState, useEffect } from "react";
import {
  DropZone,
  Drawer,
  AutoField,
  FieldLabel,
  Button,
  ActionBar,
  usePuck,
  Action,
  type TextField,
} from "@measured/puck";

export function CustomEditorPage({ path }: { path: string }) {
  const puck = usePuck(); // hook do Puck para acessar dados, dispatch, etc.
  const [data, setData] = useState<any>({});

  // Carregar dados iniciais
  useEffect(() => {
    fetch(`/puck/api/get?path=${path}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [path]);

  const handleSave = async () => {
    await fetch(`/puck/api/save`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  const handlePublish = async () => {
    await fetch(`/puck/api/publish`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  const handleDelete = async () => {
    await fetch(`/puck/api/delete`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto flex flex-col gap-6">
      {/* Campos principais */}
      <div className="flex flex-col gap-4">
        <FieldLabel label="Título">
          <AutoField
            value={data.title || ""}
            onChange={(val) => setData({ ...data, title: val })}
          />
        </FieldLabel>

        <FieldLabel label="Descrição curta">
          <AutoField
            value={data.shortDescription || ""}
            onChange={(val) => setData({ ...data, shortDescription: val })}
          />
        </FieldLabel>
      </div>

      {/* Blocos drag-and-drop */}
      <DropZone droppableId="content-blocks" direction="vertical">
        {(provided: any) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="flex flex-col gap-3"
          >
            {(data.blocks || []).map((block: any, index: number) => (
              <Drawer.Item
                key={block.id || index}
                name={`block-${index}`}
                id={block.id || `${index}`}
              >
                {({ children }) => (
                  <div className="p-3 border rounded bg-white shadow-sm">
                    <FieldLabel label={`Bloco ${index + 1}`}>
                      <AutoField
                        field={TextField}
                        value={block.content || ""}
                        onChange={(val) => {
                          const newBlocks = [...(data.blocks || [])];
                          newBlocks[index].content = val;
                          setData({ ...data, blocks: newBlocks });
                        }}
                      />
                    </FieldLabel>
                    {children}
                  </div>
                )}
              </Drawer.Item>
            ))}
          </div>
        )}
      </DropZone>

      <Button
        onClick={() =>
          setData({
            ...data,
            blocks: [...(data.blocks || []), { content: "" }],
          })
        }
      >
        ➕ Adicionar bloco
      </Button>

      {/* Ações */}
      <ActionBar label="Ações">
        <Action onClick={handleSave} label="💾 Salvar">
          <span></span>
        </Action>
        <Action onClick={handlePublish} label="🚀 Publicar">
          <span></span>
        </Action>
        <Action onClick={handleDelete} label="🗑️ Excluir">
          <span></span>
        </Action>
      </ActionBar>
    </div>
  );
}
