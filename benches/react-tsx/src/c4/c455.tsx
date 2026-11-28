import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1366 } from '../c13/c1366';
import { Component1367 } from '../c13/c1367';
import { Component1368 } from '../c13/c1368';

interface Item455<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode455 { Compact, Expanded, Hidden }

export interface Component455Props extends BaseProps {
  label?: string;
  initialMode?: Mode455;
  children?: ReactNode;
}

function computeItems455(seed: number, size: number): Item455[] {
  const items: Item455[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 469) % 997 });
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

export function Component455({ id, depth, className, onSelect, label = 'Component 455', initialMode = Mode455.Compact }: Component455Props) {
  const [mode, setMode] = useState<Mode455>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems455(469, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode455.Compact ? Mode455.Expanded : Mode455.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode455.Hidden) return null;

  return (
    <section className={classNames('component-455', className, mode === Mode455.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode455.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1366 id={id + '-1366'} depth={depth + 1} onSelect={onSelect} />
        <Component1367 id={id + '-1367'} depth={depth + 1} onSelect={onSelect} />
        <Component1368 id={id + '-1368'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
