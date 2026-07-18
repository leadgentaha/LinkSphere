import { useMemo, useCallback } from 'react';
import {
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from '@xyflow/react';
import { usePeopleStore } from '../stores/peopleStore';
import { useGraphStore } from '../stores/graphStore';
import type { Person, Relationship } from '../types';

function personToNode(person: Person): Node {
  return {
    id: person.id,
    type: 'person',
    position: { x: 0, y: 0 },
    data: person as unknown as Record<string, unknown>,
  };
}

function relationshipToEdge(
  rel: Relationship,
  index: number
): Edge {
  return {
    id: `e-${rel.personFromId}-${rel.personToId}-${index}`,
    source: rel.personFromId,
    target: rel.personToId,
    type: 'smoothstep',
    animated: true,
    style: {
      strokeWidth: Math.max(1, rel.strength || 1),
      opacity: 0.5 + (rel.strength || 1) * 0.1,
    },
    label: rel.type,
  };
}

export function useGraph() {
  const people = usePeopleStore((s) => s.people);
  const relationships = usePeopleStore((s) => s.relationships);
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId);
  const selectNode = useGraphStore((s) => s.selectNode);

  const initialNodes = useMemo(() => people.map(personToNode), [people]);
  const initialEdges = useMemo(
    () => relationships.map((rel, i) => relationshipToEdge(rel, i)),
    [relationships]
  );

  const [nodes, setNodes] = useNodesState(initialNodes);
  const [edges, setEdges] = useEdgesState(initialEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(changes as any);
    },
    [setNodes]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(changes as any);
    },
    [setEdges]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      setEdges((eds) =>
        eds.concat({
          id: `e-${connection.source}-${connection.target}-${Date.now()}`,
          source: connection.source,
          target: connection.target,
          type: 'smoothstep',
          animated: true,
        })
      );
    },
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  const selectedPerson = useMemo(
    () => people.find((p) => p.id === selectedNodeId) || null,
    [people, selectedNodeId]
  );

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    selectedPerson,
    selectedPersonId: selectedNodeId,
    setSelectedPersonId: selectNode,
  };
}
