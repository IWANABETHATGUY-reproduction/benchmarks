import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component334 } from '../c3/c334';
import { Component335 } from '../c3/c335';
import { Component336 } from '../c3/c336';

interface Item111<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode111 { Compact, Expanded, Hidden }

export interface Component111Props extends BaseProps {
  label?: string;
  initialMode?: Mode111;
  children?: ReactNode;
}

function computeItems111(seed: number, size: number): Item111[] {
  const items: Item111[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 182) % 997 });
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

export function Component111({ id, depth, className, onSelect, label = 'Component 111', initialMode = Mode111.Compact }: Component111Props) {
  const [mode, setMode] = useState<Mode111>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems111(182, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode111.Compact ? Mode111.Expanded : Mode111.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode111.Hidden) return null;

  return (
    <section className={classNames('component-111', className, mode === Mode111.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode111.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component334 id={id + '-334'} depth={depth + 1} onSelect={onSelect} />
        <Component335 id={id + '-335'} depth={depth + 1} onSelect={onSelect} />
        <Component336 id={id + '-336'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
