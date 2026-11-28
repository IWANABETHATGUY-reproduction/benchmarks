import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component883 } from '../c8/c883';
import { Component884 } from '../c8/c884';
import { Component885 } from '../c8/c885';

interface Item294<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode294 { Compact, Expanded, Hidden }

export interface Component294Props extends BaseProps {
  label?: string;
  initialMode?: Mode294;
  children?: ReactNode;
}

function computeItems294(seed: number, size: number): Item294[] {
  const items: Item294[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 405) % 997 });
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

export function Component294({ id, depth, className, onSelect, label = 'Component 294', initialMode = Mode294.Compact }: Component294Props) {
  const [mode, setMode] = useState<Mode294>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems294(405, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode294.Compact ? Mode294.Expanded : Mode294.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode294.Hidden) return null;

  return (
    <section className={classNames('component-294', className, mode === Mode294.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode294.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component883 id={id + '-883'} depth={depth + 1} onSelect={onSelect} />
        <Component884 id={id + '-884'} depth={depth + 1} onSelect={onSelect} />
        <Component885 id={id + '-885'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
