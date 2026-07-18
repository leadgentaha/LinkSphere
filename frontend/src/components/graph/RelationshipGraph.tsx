import { useCallback, useMemo, useRef, useEffect, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeTypes,
  MarkerType,
  SelectionMode,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { usePeopleStore } from '../../stores/peopleStore';
import { useGraphStore } from '../../stores/graphStore';
import { useUIStore } from '../../stores/uiStore';
import { useNavigate } from 'react-router-dom';
import { RELATIONSHIP_COLORS } from '../../types';
import { PersonNode } from './PersonNode.tsx';
import type { PersonNodeData } from './PersonNode.tsx';
import { motion } from 'framer-motion';

/**
 * Lightens a hex color by a given percentage.
 * Used to make relationship edge colors more visible on dark backgrounds.
 */
function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
  const B = Math.min(255, (num & 0x0000ff) + amt);
  return `#${(1 << 24 | R << 16 | G << 8 | B).toString(16).slice(1)}`;
}

const nodeTypes: NodeTypes = {
  personNode: PersonNode,
};

export function RelationshipGraph() {
  const { people, relationships } = usePeopleStore();
  const { positions, setPosition, selectNode } = useGraphStore();
  const { setSelectedPersonId } = useUIStore();
  const navigate = useNavigate();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  // Detect dark mode
  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  // Calculate graph layout
  const { graphNodes, graphEdges } = useMemo(() => {
    const gNodes: Node[] = [];
    const gEdges: Edge[] = [];

    // Create nodes
    people.forEach((person, index) => {
      const savedPos = positions.find((p) => p.personId === person.id);
      const angle = (2 * Math.PI * index) / people.length;
      const radius = Math.min(300 + index * 20, 800);

      gNodes.push({
        id: person.id,
        type: 'personNode',
        position: savedPos
          ? { x: savedPos.x, y: savedPos.y }
          : {
              x: Math.cos(angle) * radius,
              y: Math.sin(angle) * radius,
            },
        data: {
          person,
          isFavorite: person.isFavorite,
          relationshipStrength: person.relationshipStrength,
        } as PersonNodeData,
      });
    });

    // Create edges from relationships
    relationships.forEach((rel) => {
      const baseColor = RELATIONSHIP_COLORS[rel.type] || '#6B7280';
      // In dark mode, lighten the color for better visibility on dark backgrounds
      const color = isDark ? lightenColor(baseColor, 30) : baseColor;
      const strength = rel.strength || 1;
      const edgeWidth = 1 + strength * 0.5;

      gEdges.push({
        id: rel.id,
        source: rel.personFromId,
        target: rel.personToId,
        type: 'smoothstep',
        animated: true,
        style: {
          stroke: color,
          strokeWidth: edgeWidth,
          opacity: isDark ? 0.8 : 0.6,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: color,
        },
        label: `${rel.type} (${rel.strength}/5)`,
        labelStyle: {
          fontSize: 10,
          fill: isDark ? '#ffffff' : color,
          fontWeight: 500,
        },
        ...(isDark && {
          labelBgPadding: [6, 3] as [number, number],
          labelBgStyle: {
            fill: '#000000',
            fillOpacity: 0.85,
            rx: 4,
            ry: 4,
          },
        }),
      });
    });

    return { graphNodes: gNodes, graphEdges: gEdges };
  }, [people, relationships, positions, isDark]);

  // Sync nodes and edges
  useEffect(() => {
    setNodes(graphNodes);
    setEdges(graphEdges);
  }, [graphNodes, graphEdges, setNodes, setEdges]);

  const onNodeDragStop = useCallback(
    (_: any, node: Node) => {
      setPosition(node.id, node.position.x, node.position.y);
    },
    [setPosition]
  );

  const onNodeDoubleClick = useCallback(
    (_: any, node: Node) => {
      setSelectedPersonId(node.id);
      navigate(`/profile/${node.id}`);
    },
    [navigate, setSelectedPersonId]
  );

  const onNodeClick = useCallback(
    (_: any, node: Node) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-full h-full"
      ref={reactFlowWrapper}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeDragStop={onNodeDragStop}
        onNodeDoubleClick={onNodeDoubleClick}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        selectionMode={SelectionMode.Partial}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={4}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
        }}
        className="bg-neutral-50 dark:bg-neutral-950"
      >
        <Background
          color="#e5e5e5"
          gap={20}
          size={1}
          className="dark:opacity-20"
        />
        <Controls
          className="!rounded-2xl !border-neutral-200 dark:!border-neutral-800 !shadow-lg"
          showInteractive={false}
        />
        <MiniMap
          nodeStrokeColor="#6b7280"
          nodeColor="#f5f5f5"
          nodeBorderRadius={8}
          className="!rounded-2xl !border-neutral-200 dark:!border-neutral-800 !shadow-lg"
        />
        <Panel position="top-left" className="!m-0">
          <div className="px-4 py-2">
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              Your Network
            </h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              {people.length} people · {relationships.length} connections
            </p>
          </div>
        </Panel>
      </ReactFlow>
    </motion.div>
  );
}
