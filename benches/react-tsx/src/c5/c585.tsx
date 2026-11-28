import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1756 } from '../c17/c1756';
import { Component1757 } from '../c17/c1757';
import { Component1758 } from '../c17/c1758';

interface Item585<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode585 { Compact, Expanded, Hidden }

export interface Component585Props extends BaseProps {
  label?: string;
  initialMode?: Mode585;
  children?: ReactNode;
}

function computeItems585(seed: number, size: number): Item585[] {
  const items: Item585[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 712) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component585({ id, depth, className, onSelect, label = 'Component 585', initialMode = Mode585.Compact }: Component585Props) {
  const [mode, setMode] = useState<Mode585>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems585(712, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode585.Compact ? Mode585.Expanded : Mode585.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode585.Hidden) return null;

  return (
    <section className={classNames('component-585', className, mode === Mode585.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode585.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1756 id={id + '-1756'} depth={depth + 1} onSelect={onSelect} />
        <Component1757 id={id + '-1757'} depth={depth + 1} onSelect={onSelect} />
        <Component1758 id={id + '-1758'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
