import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2674 } from '../c26/c2674';
import { Component2675 } from '../c26/c2675';
import { Component2676 } from '../c26/c2676';

interface Item891<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode891 { Compact, Expanded, Hidden }

export interface Component891Props extends BaseProps {
  label?: string;
  initialMode?: Mode891;
  children?: ReactNode;
}

function computeItems891(seed: number, size: number): Item891[] {
  const items: Item891[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 530) % 997 });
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

export function Component891({ id, depth, className, onSelect, label = 'Component 891', initialMode = Mode891.Compact }: Component891Props) {
  const [mode, setMode] = useState<Mode891>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems891(530, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode891.Compact ? Mode891.Expanded : Mode891.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode891.Hidden) return null;

  return (
    <section className={classNames('component-891', className, mode === Mode891.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode891.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2674 id={id + '-2674'} depth={depth + 1} onSelect={onSelect} />
        <Component2675 id={id + '-2675'} depth={depth + 1} onSelect={onSelect} />
        <Component2676 id={id + '-2676'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
