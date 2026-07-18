import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Avatar } from '../ui/Avatar';
import { Star } from 'lucide-react';
import type { Person } from '../../types';
import { RELATIONSHIP_COLORS } from '../../types';

export type PersonNodeData = {
  person: Person;
  isFavorite: boolean;
  relationshipStrength: number;
};

export const PersonNode = memo(({ data }: NodeProps) => {
  const nodeData = data as unknown as PersonNodeData;
  const { person, isFavorite, relationshipStrength } = nodeData;

  const glowClass = isFavorite
    ? 'shadow-[0_0_15px_rgba(250,204,21,0.3)] ring-2 ring-amber-400/50'
    : '';

  const strengthColors = [
    'border-neutral-200',
    'border-blue-200',
    'border-blue-300',
    'border-blue-400',
    'border-blue-500',
  ];

  const relColor = RELATIONSHIP_COLORS[person.relationshipType] || '#6B7280';

  return (
    <div
      className={`
        relative px-3 py-2 rounded-2xl bg-white dark:bg-neutral-800
        border-2 ${strengthColors[relationshipStrength - 1] || 'border-neutral-200'}
        shadow-lg hover:shadow-xl transition-shadow duration-200
        min-w-[140px] cursor-pointer
        ${glowClass}
      `}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-neutral-400 !w-2 !h-2"
      />
      
      <div className="flex items-center gap-2.5">
        <Avatar src={person.profilePicture} name={person.name} size="sm" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
            {person.name}
          </p>
          {person.nickname && (
            <p className="text-xs text-neutral-500 truncate">{person.nickname}</p>
          )}
          {/* Show the person's relationship type tag */}
          <span
            className="text-[10px] font-medium mt-0.5 inline-block"
            style={{ color: relColor }}
          >
            {person.relationshipType}
          </span>
        </div>
        {isFavorite && (
          <Star size={12} className="text-amber-400 fill-amber-400" />
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-neutral-400 !w-2 !h-2"
      />
    </div>
  );
});

PersonNode.displayName = 'PersonNode';
