import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GraphPosition } from '../types';

interface GraphState {
  positions: GraphPosition[];
  zoom: number;
  panX: number;
  panY: number;
  selectedNodeId: string | null;
  highlightedNodeId: string | null;
  
  setPosition: (personId: string, x: number, y: number) => void;
  setPositions: (positions: GraphPosition[]) => void;
  getPosition: (personId: string) => { x: number; y: number } | undefined;
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  selectNode: (id: string | null) => void;
  highlightNode: (id: string | null) => void;
  flyToNode: (personId: string) => void;
  resetView: () => void;
}

export const useGraphStore = create<GraphState>()(
  persist(
    (set, get) => ({
      positions: [],
      zoom: 1,
      panX: 0,
      panY: 0,
      selectedNodeId: null,
      highlightedNodeId: null,

      setPosition: (personId, x, y) =>
        set((state) => {
          const existing = state.positions.findIndex((p) => p.personId === personId);
          if (existing >= 0) {
            const positions = [...state.positions];
            positions[existing] = { personId, x, y };
            return { positions };
          }
          return { positions: [...state.positions, { personId, x, y }] };
        }),

      setPositions: (positions) => set({ positions }),

      getPosition: (personId) =>
        get().positions.find((p) => p.personId === personId),

      setZoom: (zoom) => set({ zoom }),
      setPan: (x, y) => set({ panX: x, panY: y }),
      selectNode: (id) => set({ selectedNodeId: id }),
      highlightNode: (id) => set({ highlightedNodeId: id }),

      flyToNode: (personId) => {
        const pos = get().positions.find((p) => p.personId === personId);
        if (pos) {
          set({
            panX: -pos.x * get().zoom + window.innerWidth / 2,
            panY: -pos.y * get().zoom + window.innerHeight / 2,
            zoom: 1.5,
            highlightedNodeId: personId,
          });
        }
      },

      resetView: () =>
        set({
          zoom: 1,
          panX: 0,
          panY: 0,
          selectedNodeId: null,
          highlightedNodeId: null,
        }),
    }),
    {
      name: 'linksphere-graph',
      version: 2,
    }
  )
);
