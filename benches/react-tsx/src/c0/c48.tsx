import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component145 } from '../c1/c145';
import { Component146 } from '../c1/c146';
import { Component147 } from '../c1/c147';

interface Item48<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode48 { Compact, Expanded, Hidden }

export interface Component48Props extends BaseProps {
  label?: string;
  initialMode?: Mode48;
  children?: ReactNode;
}

function computeItems48(seed: number, size: number): Item48[] {
  const items: Item48[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 622) % 997 });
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

export function Component48({ id, depth, className, onSelect, label = 'Component 48', initialMode = Mode48.Compact }: Component48Props) {
  const [mode, setMode] = useState<Mode48>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems48(622, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode48.Compact ? Mode48.Expanded : Mode48.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode48.Hidden) return null;

  return (
    <section className={classNames('component-48', className, mode === Mode48.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode48.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component145 id={id + '-145'} depth={depth + 1} onSelect={onSelect} />
        <Component146 id={id + '-146'} depth={depth + 1} onSelect={onSelect} />
        <Component147 id={id + '-147'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
