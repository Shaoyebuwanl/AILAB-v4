import { hasLessonMockData } from "@/lib/mockLessonData";
import MapNode from "./MapNode";

export type NodeStatus = "locked" | "available" | "current" | "completed";
export type NodeType = "lesson" | "chest" | "video" | "checkpoint";

export type GameMapNode = {
  id: string;
  type: NodeType;
  status: NodeStatus;
  label?: string;
  xOffset: "left" | "center" | "right";
  blockedByEnergy?: boolean;
};

type GameMapProps = {
  nodes: GameMapNode[];
  entryNotice?: {
    title: string;
    body: string;
  } | null;
};

const offsetClassMap = {
  left: "justify-start pl-6",
  center: "justify-center",
  right: "justify-end pr-6",
};

export default function GameMap({ nodes, entryNotice }: GameMapProps) {
  return (
    <div className="relative mt-6 rounded-[28px] bg-[#f7f8fc] pb-24">
      {entryNotice ? (
        <div className="mx-4 pt-4">
          <div className="rounded-[22px] border border-[#fed7aa] bg-[#fff7ed] px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ea580c]">
              {entryNotice.title}
            </p>
            <p className="mt-1 text-sm leading-6 text-[#9a3412]">
              {entryNotice.body}
            </p>
          </div>
        </div>
      ) : null}

      <div
        className={`absolute left-1/2 bottom-10 w-2 -translate-x-1/2 rounded-full bg-[#eceef5] ${
          entryNotice ? "top-32" : "top-10"
        }`}
      />

      <div className="relative space-y-10 py-6">
        {nodes.map((node) => {
          const href =
            node.type === "lesson" &&
            hasLessonMockData(node.id) &&
            !node.blockedByEnergy &&
            (node.status === "current" || node.status === "completed")
              ? `/lesson/${node.id}`
              : undefined;

          return (
            <div
              key={node.id}
              className={`flex ${offsetClassMap[node.xOffset]}`}
            >
              <MapNode
                type={node.type}
                status={node.status}
                label={node.label}
                blockedByEnergy={node.blockedByEnergy}
                href={href}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
