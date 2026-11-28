import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component493 } from '../c4/c493';
import { Component494 } from '../c4/c494';
import { Component495 } from '../c4/c495';

interface Item164<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode164 { Compact, Expanded, Hidden }

export interface Component164Props extends BaseProps {
  label?: string;
  initialMode?: Mode164;
  children?: ReactNode;
}

function computeItems164(seed: number, size: number): Item164[] {
  const items: Item164[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 29) % 997 });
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

export function Component164({ id, depth, className, onSelect, label = 'Component 164', initialMode = Mode164.Compact }: Component164Props) {
  const [mode, setMode] = useState<Mode164>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems164(29, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode164.Compact ? Mode164.Expanded : Mode164.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode164.Hidden) return null;

  return (
    <section className={classNames('component-164', className, mode === Mode164.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode164.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component493 id={id + '-493'} depth={depth + 1} onSelect={onSelect} />
        <Component494 id={id + '-494'} depth={depth + 1} onSelect={onSelect} />
        <Component495 id={id + '-495'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
